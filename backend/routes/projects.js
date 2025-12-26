const express = require('express');
const router = express.Router();
const { body, query } = require('express-validator');
const projectController = require('../controllers/projectController');
const { authenticate, authorize } = require('../middleware/auth');
const { handleValidationErrors } = require('../middleware/errorHandler');

// Validaciones
const createProjectValidation = [
  body('name')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Project name must be between 3 and 100 characters'),
  body('description')
    .optional()
    .trim(),
  body('status')
    .optional()
    .isIn(['planning', 'active', 'on-hold', 'completed', 'archived'])
    .withMessage('Invalid status'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Invalid priority'),
  body('startDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid start date'),
  body('endDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid end date'),
  body('color')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('Invalid color format (use hex format like #FF5733)')
];

const updateProjectValidation = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Project name must be between 3 and 100 characters'),
  body('description')
    .optional()
    .trim(),
  body('status')
    .optional()
    .isIn(['planning', 'active', 'on-hold', 'completed', 'archived'])
    .withMessage('Invalid status'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Invalid priority'),
  body('startDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid start date'),
  body('endDate')
    .optional()
    .isISO8601()
    .withMessage('Invalid end date'),
  body('color')
    .optional()
    .matches(/^#[0-9A-F]{6}$/i)
    .withMessage('Invalid color format (use hex format like #FF5733)')
];

const queryValidation = [
  query('status')
    .optional()
    .isIn(['planning', 'active', 'on-hold', 'completed', 'archived'])
    .withMessage('Invalid status'),
  query('priority')
    .optional()
    .isIn(['low', 'medium', 'high', 'urgent'])
    .withMessage('Invalid priority'),
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
];

// Aplicar autenticación a todas las rutas
router.use(authenticate);

// Rutas de proyectos
router.get('/', queryValidation, handleValidationErrors, projectController.getAllProjects);
router.get('/:id', projectController.getProjectById);
router.post('/', createProjectValidation, handleValidationErrors, projectController.createProject);
router.put('/:id', updateProjectValidation, handleValidationErrors, projectController.updateProject);
router.delete('/:id', projectController.deleteProject);
router.get('/:id/stats', projectController.getProjectStats);

module.exports = router;