const { User, Task, Attachment, Project } = require('../models');
const fs = require('fs').promises;
const path = require('path');

// Subir avatar de usuario
exports.uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    // Eliminar avatar anterior si existe
    if (req.user.avatar) {
      const oldAvatarPath = path.join(__dirname, '..', req.user.avatar);
      try {
        await fs.unlink(oldAvatarPath);
      } catch (error) {
        console.log('Could not delete old avatar:', error.message);
      }
    }

    // Actualizar usuario con nueva ruta de avatar
    const avatarPath = `/uploads/avatars/${req.file.filename}`;
    await req.user.update({ avatar: avatarPath });

    res.json({
      success: true,
      message: 'Avatar uploaded successfully',
      data: {
        avatar: avatarPath
      }
    });
  } catch (error) {
    // Eliminar archivo subido si hay error
    if (req.file) {
      try {
        await fs.unlink(req.file.path);
      } catch (unlinkError) {
        console.error('Error deleting file:', unlinkError);
      }
    }
    next(error);
  }
};

// Eliminar avatar de usuario
exports.deleteAvatar = async (req, res, next) => {
  try {
    if (!req.user.avatar) {
      return res.status(404).json({
        success: false,
        message: 'No avatar to delete'
      });
    }

    const avatarPath = path.join(__dirname, '..', req.user.avatar);
    
    try {
      await fs.unlink(avatarPath);
    } catch (error) {
      console.log('Could not delete avatar file:', error.message);
    }

    await req.user.update({ avatar: null });

    res.json({
      success: true,
      message: 'Avatar deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Subir adjunto a tarea
exports.uploadAttachment = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const { taskId } = req.params;

    // Verificar que la tarea existe y el usuario tiene acceso
    const task = await Task.findByPk(taskId, {
      include: [{ model: Project, as: 'project' }]
    });

    if (!task) {
      // Eliminar archivo subido
      await fs.unlink(req.file.path);
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    if (req.user.role !== 'admin' && task.project.ownerId !== req.user.id) {
      // Eliminar archivo subido
      await fs.unlink(req.file.path);
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Crear registro de adjunto
    const attachment = await Attachment.create({
      filename: req.file.filename,
      originalName: req.file.originalname,
      mimeType: req.file.mimetype,
      size: req.file.size,
      path: `/uploads/attachments/${req.file.filename}`,
      taskId,
      uploadedBy: req.user.id
    });

    const attachmentWithUploader = await Attachment.findByPk(attachment.id, {
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'username', 'firstName', 'lastName']
        }
      ]
    });

    res.status(201).json({
      success: true,
      message: 'Attachment uploaded successfully',
      data: attachmentWithUploader
    });
  } catch (error) {
    // Eliminar archivo subido si hay error
    if (req.file) {
      try {
        await fs.unlink(req.file.path);
      } catch (unlinkError) {
        console.error('Error deleting file:', unlinkError);
      }
    }
    next(error);
  }
};

// Obtener adjuntos de una tarea
exports.getTaskAttachments = async (req, res, next) => {
  try {
    const { taskId } = req.params;

    // Verificar acceso a la tarea
    const task = await Task.findByPk(taskId, {
      include: [{ model: Project, as: 'project' }]
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    if (req.user.role !== 'admin' && task.project.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const attachments = await Attachment.findAll({
      where: { taskId },
      include: [
        {
          model: User,
          as: 'uploader',
          attributes: ['id', 'username', 'firstName', 'lastName', 'avatar']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: attachments
    });
  } catch (error) {
    next(error);
  }
};

// Eliminar adjunto
exports.deleteAttachment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const attachment = await Attachment.findByPk(id, {
      include: [
        {
          model: Task,
          as: 'task',
          include: [{ model: Project, as: 'project' }]
        }
      ]
    });

    if (!attachment) {
      return res.status(404).json({
        success: false,
        message: 'Attachment not found'
      });
    }

    // Verificar permisos
    const canDelete = 
      req.user.role === 'admin' ||
      attachment.task.project.ownerId === req.user.id ||
      attachment.uploadedBy === req.user.id;

    if (!canDelete) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    // Eliminar archivo físico
    const filePath = path.join(__dirname, '..', attachment.path);
    try {
      await fs.unlink(filePath);
    } catch (error) {
      console.log('Could not delete attachment file:', error.message);
    }

    // Eliminar registro de base de datos
    await attachment.destroy();

    res.json({
      success: true,
      message: 'Attachment deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

// Descargar adjunto
exports.downloadAttachment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const attachment = await Attachment.findByPk(id, {
      include: [
        {
          model: Task,
          as: 'task',
          include: [{ model: Project, as: 'project' }]
        }
      ]
    });

    if (!attachment) {
      return res.status(404).json({
        success: false,
        message: 'Attachment not found'
      });
    }

    // Verificar permisos
    if (req.user.role !== 'admin' && attachment.task.project.ownerId !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Access denied'
      });
    }

    const filePath = path.join(__dirname, '..', attachment.path);
    
    res.download(filePath, attachment.originalName, (error) => {
      if (error) {
        console.error('Download error:', error);
        if (!res.headersSent) {
          res.status(500).json({
            success: false,
            message: 'Error downloading file'
          });
        }
      }
    });
  } catch (error) {
    next(error);
  }
};