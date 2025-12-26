# 🚀 TaskFlow - Guía de Inicio Rápido

## Iniciar la Aplicación en Visual Studio Code

### Paso 1: Abrir el Proyecto
```bash
# Abre Visual Studio Code
code taskflow-app
```

### Paso 2: Instalar PostgreSQL

#### En Windows:
1. Descarga PostgreSQL desde https://www.postgresql.org/download/windows/
2. Instala con usuario `postgres` y contraseña `postgres`
3. Asegúrate de que el puerto sea 5432

#### En Mac:
```bash
brew install postgresql@15
brew services start postgresql@15
```

#### En Linux:
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### Paso 3: Configurar el Backend

Abre una terminal en VS Code (Terminal → New Terminal):

```bash
# Navegar al backend
cd backend

# Instalar dependencias
npm install

# El archivo .env ya está configurado, pero verifica las credenciales de PostgreSQL
# Si necesitas cambiar algo, edita backend/.env

# Inicializar base de datos (crea tablas y datos de demo)
npm run init-db

# Deberías ver:
# ✅ Database connection established successfully
# ✅ Tables created successfully
# ✅ Demo user created (email: demo@taskflow.com, password: Demo123456)

# Iniciar el backend
npm run dev

# El servidor debería iniciar en http://localhost:5000
```

### Paso 4: Configurar el Frontend

Abre una NUEVA terminal en VS Code:

```bash
# Navegar al frontend
cd frontend

# Instalar dependencias
npm install

# Iniciar la aplicación
npm start

# Se abrirá automáticamente en http://localhost:3000
```

### Paso 5: ¡Usar la Aplicación!

1. La aplicación se abrirá en tu navegador
2. Usa las credenciales de demo:
   - Email: `demo@taskflow.com`
   - Password: `Demo123456`
3. ¡Explora el dashboard!

## 🐳 Opción Alternativa: Usar Docker

Si tienes Docker instalado, es mucho más simple:

```bash
# En la raíz del proyecto
docker-compose up --build

# Espera a que todos los servicios inicien
# Frontend: http://localhost
# Backend: http://localhost:5000
```

Para detener Docker:
```bash
docker-compose down
```

## 🔧 Solución de Problemas

### Error: "Port 5000 already in use"
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
```

### Error: "Cannot connect to PostgreSQL"
1. Verifica que PostgreSQL esté corriendo
2. Verifica las credenciales en `backend/.env`
3. Crea la base de datos manualmente:
```bash
psql -U postgres
CREATE DATABASE taskflow_db;
\q
```

### Error: "npm install fails"
```bash
# Limpia caché de npm
npm cache clean --force

# Borra node_modules e intenta de nuevo
rm -rf node_modules package-lock.json
npm install
```

### La página no carga en el frontend
1. Verifica que el backend esté corriendo en el puerto 5000
2. Abre http://localhost:5000/api/health en tu navegador
3. Deberías ver un mensaje JSON de éxito

## 📱 Características para Probar

### 1. Dashboard
- Visualiza estadísticas de proyectos y tareas
- Ve proyectos recientes
- Ve tareas recientes

### 2. Crear Proyecto
1. Ve a "Projects"
2. Click en "New Project"
3. Llena el formulario
4. El proyecto aparecerá en el dashboard

### 3. Crear Tarea
1. Abre un proyecto
2. Click en "New Task"
3. Asigna la tarea a ti mismo
4. Cambia el estado arrastrando (si implementaste drag & drop) o editando

### 4. Subir Avatar
1. Ve a "Profile"
2. Click en "Upload Avatar"
3. Selecciona una imagen
4. Se actualizará en el navbar

### 5. Adjuntar Archivos a Tareas
1. Abre una tarea
2. Sube un archivo (PDF, imagen, documento)
3. Descarga o elimina adjuntos

## 🎯 Próximos Pasos

1. **Personaliza**: Cambia colores, logos, etc.
2. **Añade Funcionalidades**: Comentarios, notificaciones, etc.
3. **Despliega**: Usa Docker en un servidor o plataforma cloud
4. **Mejora**: Añade tests, optimiza rendimiento

## 📚 Recursos Útiles

- Documentación de React: https://react.dev
- Documentación de Express: https://expressjs.com
- Documentación de Sequelize: https://sequelize.org
- Documentación de PostgreSQL: https://www.postgresql.org/docs

## 💬 ¿Necesitas Ayuda?

Si encuentras problemas:
1. Revisa los logs en la terminal
2. Verifica que todos los servicios estén corriendo
3. Consulta el README.md completo
4. Busca el error en Google o Stack Overflow

---

**¡Disfruta construyendo con TaskFlow! 🎉**