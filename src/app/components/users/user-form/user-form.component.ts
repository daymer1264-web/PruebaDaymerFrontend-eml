import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../../services/user.service';
import { User } from '../../../models/user.model';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private userService = inject(UserService);

  @Input() user: User | null = null;
  @Input() mode: 'create' | 'edit' = 'create';
  @Output() userSaved = new EventEmitter<User>();
  @Output() cancelled = new EventEmitter<void>();

  userForm: FormGroup;
  isLoading = false;
  errorMessage = '';

  constructor() {
    this.userForm = this.fb.group({
      nombres: ['', [Validators.required, Validators.maxLength(100)]],
      apellidos: ['', [Validators.required, Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(150)]],
      telefono: ['', [Validators.required, Validators.pattern(/^\d{7,20}$/)]],
      password: [''],
      estado: ['activo', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.mode === 'create') {
      this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    } else if (this.user) {
      this.userForm.patchValue({
        nombres: this.user.nombres,
        apellidos: this.user.apellidos,
        email: this.user.email,
        telefono: this.user.telefono,
        estado: this.user.estado
      });
    }
    this.userForm.get('password')?.updateValueAndValidity();
  }

  onSubmit(): void {
    if (this.userForm.valid) {
      this.isLoading = true;
      this.errorMessage = '';

      const userData = { ...this.userForm.value };

      if (this.mode === 'edit' && !userData.password) {
        delete userData.password;
      }

      const request = this.mode === 'create'
        ? this.userService.createUser(userData)
        : this.userService.updateUser(this.user!.id!, userData);

      request.subscribe({
        next: (user) => {
          this.userSaved.emit(user);
        },
        error: (error) => {
          this.isLoading = false;
          if (error.error?.errors) {
            const errors = error.error.errors;
            this.errorMessage = Object.values(errors).flat().join('. ');
          } else if (error.error?.message) {
            this.errorMessage = error.error.message;
          } else {
            this.errorMessage = 'Error al guardar el usuario. Por favor, intenta nuevamente.';
          }
        }
      });
    }
  }

  onCancel(): void {
    this.cancelled.emit();
  }

  get nombres() {
    return this.userForm.get('nombres');
  }

  get apellidos() {
    return this.userForm.get('apellidos');
  }

  get email() {
    return this.userForm.get('email');
  }

  get telefono() {
    return this.userForm.get('telefono');
  }

  get password() {
    return this.userForm.get('password');
  }

  get estado() {
    return this.userForm.get('estado');
  }

  onlyNumbers(event: KeyboardEvent): boolean {
    const charCode = event.which || event.keyCode;
    
    // Permitir solo números (48-57)
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      event.preventDefault();
      return false;
    }
    
    return true;
  }

  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedText = event.clipboardData?.getData('text') || '';
    
    // Filtrar solo números
    const numbersOnly = pastedText.replace(/[^0-9]/g, '');
    
    if (numbersOnly && this.userForm.get('telefono')) {
      this.userForm.patchValue({ telefono: numbersOnly });
    }
  }
}
