# 📋 TaskFlow - Full-Stack Task Management Application

Una aplicación profesional de gestión de tareas y proyectos construida con tecnologías modernas.

## 🚀 Tecnologías Utilizadas

### Backend
- **Node.js** + **Express** - Framework web
- **PostgreSQL** - Base de datos relacional
- **Sequelize** - ORM para PostgreSQL
- **JWT** - Autenticación y autorización
- **Bcrypt** - Encriptación de contraseñas
- **Multer** - Subida de archivos
- **Express Validator** - Validación de datos

### Frontend
- **React 18** - Biblioteca de UI
- **React Router DOM** - Enrutamiento
- **Context API** - Gestión de estado global
- **React Hook Form** - Manejo de formularios
- **Zod** - Validación de esquemas
- **Axios** - Cliente HTTP

### DevOps
- **Docker** - Contenerización
- **Docker Compose** - Orquestación de contenedores
- **Nginx** - Servidor web y proxy reverso

## 📁 Estructura del Proyecto

```
taskflow-app/
├── backend/
│   ├── config/
│   │   └── database.js          # Configuración de Sequelize
│   ├── controllers/
│   │   ├── authController.js    # Controlador de autenticación
│   │   ├── projectController.js # Controlador de proyectos
│   │   ├── taskController.js    # Controlador de tareas
│   │   └── uploadController.js  # Controlador de archivos
│   ├── middleware/
│   │   ├── auth.js              # Middleware de autenticación
│   │   ├── errorHandler.js      # Manejo de errores
│   │   └── upload.js            # Configuración de Multer
│   ├── models/
│   │   ├── User.js              # Modelo de Usuario
│   │   ├── Project.js           # Modelo de Proyecto
│   │   ├── Task.js              # Modelo de Tarea
│   │   ├── Attachment.js        # Modelo de Adjunto
│   │   └── index.js             # Relaciones entre modelos
│   ├── routes/
│   │   ├── auth.js              # Rutas de autenticación
│   │   ├── projects.js          # Rutas de proyectos
│   │   ├── tasks.js             # Rutas de tareas
│   │   └── uploads.js           # Rutas de subida de archivos
│   ├── scripts/
│   │   └── initDatabase.js      # Script de inicialización
│   ├── .env                     # Variables de entorno
│   ├── package.json
│   └── server.js                # Servidor principal
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js        # Barra de navegación
│   │   │   ├── Navbar.css
│   │   │   └── PrivateRoute.js  # Protección de rutas
│   │   ├── contexts/
│   │   │   ├── AuthContext.js   # Context de autenticación
│   │   │   └── TaskContext.js   # Context de tareas y proyectos
│   │   ├── config/
│   │   │   └── api.js           # Configuración de Axios
│   │   ├── pages/
│   │   │   ├── Login.js         # Página de login
│   │   │   ├── Register.js      # Página de registro
│   │   │   ├── Dashboard.js     # Dashboard principal
│   │   │   ├── Dashboard.css
│   │   │   └── Auth.css
│   │   ├── App.js               # Componente principal
│   │   ├── index.js             # Punto de entrada
│   │   └── index.css            # Estilos globales
│   ├── .env                     # Variables de entorno
│   ├── nginx.conf               # Configuración de Nginx
│   └── package.json
│
├── docker-compose.yml           # Orquestación de servicios
├── Dockerfile.backend           # Dockerfile del backend
└── Dockerfile.frontend          # Dockerfile del frontend
```

## 🔧 Instalación y Configuración

### Requisitos Previos
- Node.js 18+ y npm
- PostgreSQL 15+
- Docker y Docker Compose (opcional)

### Opción 1: Instalación Local

#### 1. Clonar el repositorio (o crear la estructura)
```bash
cd taskflow-app
```

#### 2. Configurar el Backend

```bash
cd backend

# Instalar dependencias
npm install

# Configurar variables de entorno
# Editar .env con tus credenciales de PostgreSQL

# Inicializar base de datos (crear tablas y datos de prueba)
npm run init-db

# Iniciar servidor de desarrollo
npm run dev
```

El backend estará disponible en http://localhost:5000

#### 3. Configurar el Frontend

```bash
cd ../frontend

# Instalar dependencias
npm install

# Iniciar aplicación de desarrollo
npm start
```

El frontend estará disponible en http://localhost:3000

### Opción 2: Instalación con Docker

```bash
# Construir e iniciar todos los servicios
docker-compose up --build

# O en modo detached (segundo plano)
docker-compose up -d --build

# Ver logs
docker-compose logs -f

# Detener servicios
docker-compose down
```

Con Docker:
- Frontend: http://localhost
- Backend API: http://localhost:5000
- PostgreSQL: localhost:5432

## 📚 Características Principales

### ✅ Sistema de Autenticación
- Registro de usuarios con validación
- Login con JWT y refresh tokens
- Protección de rutas por roles (admin, manager, user)
- Renovación automática de tokens
- Gestión de sesiones

### 📁 Gestión de Proyectos
- Crear, editar y eliminar proyectos
- Estados: planning, active, on-hold, completed, archived
- Prioridades: low, medium, high, urgent
- Colores personalizados
- Estadísticas de tareas por proyecto

### ✅ Gestión de Tareas
- Crear, editar y eliminar tareas
- Estados: todo, in-progress, review, done, cancelled
- Asignación de tareas a usuarios
- Fechas de vencimiento
- Estimación y registro de horas
- Etiquetas personalizadas
- Filtros avanzados por estado, prioridad, proyecto

### 📎 Gestión de Archivos
- Subida de avatar de usuario
- Adjuntos en tareas
- Validación de tipo y tamaño de archivo
- Límite de 5MB por archivo
- Descarga de adjuntos

### 🎨 Interfaz de Usuario
- Dashboard interactivo con estadísticas
- Diseño responsive
- Filtros y búsqueda en tiempo real
- Navegación intuitiva
- Feedback visual (badges, alertas)

## 🔐 API Endpoints

### Autenticación
```
POST   /api/auth/register      - Registrar usuario
POST   /api/auth/login         - Iniciar sesión
POST   /api/auth/refresh       - Refrescar token
POST   /api/auth/logout        - Cerrar sesión
GET    /api/auth/profile       - Obtener perfil
PUT    /api/auth/profile       - Actualizar perfil
POST   /api/auth/change-password - Cambiar contraseña
```

### Proyectos
```
GET    /api/projects           - Listar proyectos
GET    /api/projects/:id       - Obtener proyecto
POST   /api/projects           - Crear proyecto
PUT    /api/projects/:id       - Actualizar proyecto
DELETE /api/projects/:id       - Eliminar proyecto
GET    /api/projects/:id/stats - Estadísticas del proyecto
```

### Tareas
```
GET    /api/tasks              - Listar tareas
GET    /api/tasks/my-tasks     - Mis tareas asignadas
GET    /api/tasks/:id          - Obtener tarea
POST   /api/tasks              - Crear tarea
PUT    /api/tasks/:id          - Actualizar tarea
DELETE /api/tasks/:id          - Eliminar tarea
```

### Archivos
```
POST   /api/uploads/avatar                    - Subir avatar
DELETE /api/uploads/avatar                    - Eliminar avatar
POST   /api/uploads/tasks/:taskId/attachments - Subir adjunto
GET    /api/uploads/tasks/:taskId/attachments - Listar adjuntos
GET    /api/uploads/attachments/:id/download  - Descargar adjunto
DELETE /api/uploads/attachments/:id           - Eliminar adjunto
```

## 🔑 Credenciales de Demo

Después de ejecutar `npm run init-db` en el backend:

```
Email: demo@taskflow.com
Password: Demo123456
```

## 🛠️ Scripts Disponibles

### Backend
```bash
npm start        # Iniciar servidor en producción
npm run dev      # Iniciar servidor en desarrollo con nodemon
npm run init-db  # Inicializar base de datos con datos de prueba
```

### Frontend
```bash
npm start        # Iniciar en modo desarrollo
npm run build    # Crear build de producción
npm test         # Ejecutar tests
```

## 🔒 Seguridad

- Contraseñas encriptadas con bcrypt
- JWT con refresh tokens
- Headers de seguridad con Helmet
- Validación de entrada en frontend y backend
- CORS configurado
- Protección contra inyección SQL (Sequelize ORM)
- Rate limiting en subida de archivos
- Validación de tipos de archivo

## 🌟 Mejoras Futuras

- [ ] Notificaciones en tiempo real (WebSockets)
- [ ] Colaboración en tiempo real
- [ ] Comentarios en tareas
- [ ] Historial de cambios
- [ ] Exportar reportes (PDF, Excel)
- [ ] Integración con calendarios
- [ ] Notificaciones por email
- [ ] Sistema de permisos granular
- [ ] API GraphQL
- [ ] Modo offline

## 📝 Notas de Desarrollo

### Variables de Entorno

**Backend (.env)**
```env
PORT=5000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=taskflow_db
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your-secret-key
JWT_REFRESH_SECRET=your-refresh-secret
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
CORS_ORIGIN=http://localhost:3000
```

**Frontend (.env)**
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_NAME=TaskFlow
```

### Base de Datos

El script `initDatabase.js` crea:
- 1 usuario demo (admin)
- 1 proyecto de demostración
- 5 tareas de ejemplo

Para reiniciar la base de datos:
```bash
cd backend
npm run init-db
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea tu rama de características (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.

## 👤 Autor

Proyecto de demostración full-stack con React, Express, PostgreSQL y Docker.

## 🙏 Agradecimientos

- React Team por React
- Express Team por Express
- Sequelize Team por Sequelize
- PostgreSQL Community

---

**⭐ Si te gusta este proyecto, dale una estrella!**

**📧 ¿Preguntas? Abre un issue en GitHub**