const express = require('express');
const router = express.Router();
const uploadController = require('../controllers/uploadController');
const { authenticate } = require('../middleware/auth');
const { uploadAvatar, uploadAttachment } = require('../middleware/upload');

// Aplicar autenticación a todas las rutas
router.use(authenticate);

// Rutas de avatar
router.post('/avatar', uploadAvatar.single('avatar'), uploadController.uploadAvatar);
router.delete('/avatar', uploadController.deleteAvatar);

// Rutas de adjuntos de tareas
router.post('/tasks/:taskId/attachments', uploadAttachment.single('file'), uploadController.uploadAttachment);
router.get('/tasks/:taskId/attachments', uploadController.getTaskAttachments);
router.get('/attachments/:id/download', uploadController.downloadAttachment);
router.delete('/attachments/:id', uploadController.deleteAttachment);

module.exports = router;