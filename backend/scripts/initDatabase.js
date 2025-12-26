require('dotenv').config();
const { sequelize } = require('../config/database');
const { User, Project, Task, Attachment } = require('../models');

const initDatabase = async () => {
  try {
    console.log('🔄 Initializing database...');
    
    // Conectar a la base de datos
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    // Sincronizar modelos (forzar recreación)
    console.log('🔄 Creating tables...');
    await sequelize.sync({ force: true });
    console.log('✅ Tables created successfully');

    // Crear usuario de prueba
    console.log('🔄 Creating demo user...');
    const demoUser = await User.create({
      username: 'demo',
      email: 'demo@taskflow.com',
      password: 'Demo123456',
      firstName: 'Demo',
      lastName: 'User',
      role: 'admin'
    });
    console.log('✅ Demo user created (email: demo@taskflow.com, password: Demo123456)');

    // Crear proyecto de demostración
    console.log('🔄 Creating demo project...');
    const demoProject = await Project.create({
      name: 'TaskFlow Development',
      description: 'Development of the TaskFlow application',
      status: 'active',
      priority: 'high',
      color: '#3B82F6',
      ownerId: demoUser.id
    });
    console.log('✅ Demo project created');

    // Crear tareas de demostración
    console.log('🔄 Creating demo tasks...');
    
    await Task.create({
      title: 'Setup project structure',
      description: 'Initialize the project with proper folder structure',
      status: 'done',
      priority: 'high',
      projectId: demoProject.id,
      createdBy: demoUser.id,
      assignedTo: demoUser.id
    });

    await Task.create({
      title: 'Implement authentication',
      description: 'Add JWT-based authentication system',
      status: 'done',
      priority: 'high',
      projectId: demoProject.id,
      createdBy: demoUser.id,
      assignedTo: demoUser.id
    });

    await Task.create({
      title: 'Create dashboard UI',
      description: 'Design and implement the main dashboard interface',
      status: 'in-progress',
      priority: 'medium',
      projectId: demoProject.id,
      createdBy: demoUser.id,
      assignedTo: demoUser.id,
      tags: ['frontend', 'ui']
    });

    await Task.create({
      title: 'Add file upload feature',
      description: 'Implement file upload for avatars and task attachments',
      status: 'todo',
      priority: 'medium',
      projectId: demoProject.id,
      createdBy: demoUser.id,
      tags: ['backend', 'feature']
    });

    await Task.create({
      title: 'Write API documentation',
      description: 'Document all API endpoints with examples',
      status: 'todo',
      priority: 'low',
      projectId: demoProject.id,
      createdBy: demoUser.id,
      tags: ['documentation']
    });

    console.log('✅ Demo tasks created');

    console.log('');
    console.log('╔════════════════════════════════════════╗');
    console.log('║   Database Initialized Successfully    ║');
    console.log('╚════════════════════════════════════════╝');
    console.log('');
    console.log('Demo credentials:');
    console.log('  Email: demo@taskflow.com');
    console.log('  Password: Demo123456');
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error initializing database:', error);
    process.exit(1);
  }
};

initDatabase();