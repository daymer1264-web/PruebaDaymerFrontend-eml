# Gestión de Usuarios - Frontend Angular

Frontend desarrollado en Angular 20 para la gestión de usuarios, conectado a un backend Laravel 12.

## Tecnologías Utilizadas

- Angular 20 (standalone components)
- TypeScript
- RxJS
- Angular Router
- HttpClient
- Reactive Forms

## Características

### Autenticación
- Login con email y contraseña
- Protección de rutas con guards
- Manejo de tokens JWT
- Cierre de sesión

### Gestión de Usuarios
- Listado de usuarios ordenado alfabéticamente
- Creación de nuevos usuarios
- Edición de usuarios existentes
- Eliminación de usuarios
- Vista responsiva
- Validación de formularios
- Alertas de éxito y error

### Diseño
- Responsive (móvil, tablet y desktop)
- Colores corporativos: #3f4e96 y #e5a140
- Interfaz moderna y limpia
- Animaciones suaves
- Modales para formularios

## Instalación


npm install


## Configuración

La URL del backend debe estar en `http://localhost:8000`. Si tu backend Laravel está en otra URL, edita los archivos:

- `src/app/services/auth.service.ts` (línea de `apiUrl`)
- `src/app/services/user.service.ts` (línea de `apiUrl`)

## Ejecución en Desarrollo


ng serve -o

La aplicación estará disponible en `http://localhost:4200`

## Compilación para Producción


npm run build

Los archivos compilados estarán en la carpeta `dist/`.

## Estructura del Proyecto


src/
├── app/
│   ├── components/
│   │   ├── login/              # Componente de login
│   │   ├── user-list/          # Listado de usuarios
│   │   └── user-form/          # Formulario crear/editar
│   ├── services/
│   │   ├── auth.service.ts     # Servicio de autenticación
│   │   └── user.service.ts     # Servicio de usuarios
│   ├── guards/
│   │   └── auth.guard.ts       # Guards de protección de rutas
│   ├── models/
│   │   └── user.model.ts       # Interfaces y modelos
│   └── app.routes.ts           # Configuración de rutas
├── global_styles.css           # Estilos globales
└── index.html                  # HTML principal
```

## Rutas

- `/login` - Página de inicio de sesión (pública)
- `/users` - Gestión de usuarios (protegida)

## Validaciones Implementadas

### Login
- Email: requerido, formato válido
- Contraseña: requerida, mínimo 6 caracteres

### Usuarios
- Nombres: requerido, máximo 100 caracteres
- Apellidos: requerido, máximo 100 caracteres
- Email: requerido, formato válido, máximo 150 caracteres, único
- Teléfono: requerido, solo números, entre 7 y 20 dígitos
- Contraseña: requerida en creación, mínimo 6 caracteres (opcional en edición)
- Estado: activo o inactivo

## Integración con el Backend

El frontend consume las siguientes APIs del backend Laravel:

### Públicas
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/users` - Crear usuario (registro público)

### Protegidas (requieren token)
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/me` - Obtener usuario actual
- `GET /api/users` - Listar usuarios
- `GET /api/users/{id}` - Obtener usuario
- `PUT /api/users/{id}` - Actualizar usuario
- `DELETE /api/users/{id}` - Eliminar usuario
- `PATCH /api/users/{id}/restore` - Restaurar usuario

## Características Adicionales

- Soft delete mediante campo "estado"
- Formateo de fechas
- Mensajes de confirmación para eliminaciones
- Manejo de errores con mensajes amigables
- Formularios reactivos con validación en tiempo real
- Diseño responsivo para todos los dispositivos