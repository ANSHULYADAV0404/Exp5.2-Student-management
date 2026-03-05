import express from 'express';
const router = express.Router();
// Dhyan rakho: .js extension lagana zaroori hai ES modules mein
import * as studentController from '../controllers/studentController.js'; 
// Agar validation file hai toh use bhi import karo, warna abhi ke liye skip kar sakte ho
// import { studentValidationRules, validate } from '../middleware/validation.js';

router.get('/', studentController.getAllStudents);
router.get('/search', studentController.searchStudents);
router.get('/create', studentController.getCreateForm);
router.post('/', studentController.createStudent);
router.get('/:id', studentController.getStudentById);
router.get('/:id/edit', studentController.getEditForm);
router.put('/:id', studentController.updateStudent);
router.delete('/:id', studentController.deleteStudent);

export default router; // Ye sabse zaroori hai index.js ke liye