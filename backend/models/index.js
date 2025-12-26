const User = require('./User');
const Project = require('./Project');
const Task = require('./Task');
const Attachment = require('./Attachment');

// Relaciones entre modelos

// User - Project (Un usuario posee muchos proyectos)
User.hasMany(Project, {
  foreignKey: 'ownerId',
  as: 'projects',
  onDelete: 'CASCADE'
});
Project.belongsTo(User, {
  foreignKey: 'ownerId',
  as: 'owner'
});

// Project - Task (Un proyecto tiene muchas tareas)
Project.hasMany(Task, {
  foreignKey: 'projectId',
  as: 'tasks',
  onDelete: 'CASCADE'
});
Task.belongsTo(Project, {
  foreignKey: 'projectId',
  as: 'project'
});

// User - Task (Tareas asignadas)
User.hasMany(Task, {
  foreignKey: 'assignedTo',
  as: 'assignedTasks',
  onDelete: 'SET NULL'
});
Task.belongsTo(User, {
  foreignKey: 'assignedTo',
  as: 'assignee'
});

// User - Task (Tareas creadas)
User.hasMany(Task, {
  foreignKey: 'createdBy',
  as: 'createdTasks',
  onDelete: 'CASCADE'
});
Task.belongsTo(User, {
  foreignKey: 'createdBy',
  as: 'creator'
});

// Task - Attachment (Una tarea tiene muchos adjuntos)
Task.hasMany(Attachment, {
  foreignKey: 'taskId',
  as: 'attachments',
  onDelete: 'CASCADE'
});
Attachment.belongsTo(Task, {
  foreignKey: 'taskId',
  as: 'task'
});

// User - Attachment (Archivos subidos por usuario)
User.hasMany(Attachment, {
  foreignKey: 'uploadedBy',
  as: 'uploads',
  onDelete: 'CASCADE'
});
Attachment.belongsTo(User, {
  foreignKey: 'uploadedBy',
  as: 'uploader'
});

module.exports = {
  User,
  Project,
  Task,
  Attachment
};