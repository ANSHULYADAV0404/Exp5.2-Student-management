import express from 'express';
import { getAllStudents, getCreateForm, createStudent, getStudentById, getEditForm, updateStudent, deleteStudent, searchStudents } from '../controllers/studentController.js';
import { studentValidationRules, validate } from '../middleware/validation.js';

const router = express.Router();

/**
 * RESTful Routes for Student Management
 * Mapping routes to CRUD operations
 */

// GET - List all students
// Route: /students (index)
router.get('/', getAllStudents);

// GET - Search students
// Route: /students/search?query=name
router.get('/search', searchStudents);

// GET - Show create form
// Route: /students/create
router.get('/create', getCreateForm);

// POST - Create new student
// Route: POST /students (create)
router.post(
  '/',
  studentValidationRules(),
  validate,
  createStudent
);

// GET - Show single student
// Route: /students/:id (show)
router.get('/:id', getStudentById);

// GET - Show edit form
// Route: /students/:id/edit
router.get('/:id/edit', getEditForm);

// PUT - Update student
// Route: PUT /students/:id (update)
router.put(
  '/:id',
  studentValidationRules(),
  validate,
  updateStudent
);

// DELETE - Delete student
// Route: DELETE /students/:id (destroy)
router.delete('/:id', deleteStudent);

export default router;
