import express from 'express';
import { register, login, logout } from '../controllers/authController.js';

const router = express.Router();

// Đăng ký người dùng mới
router.post('/register', register);
router.post("/login", login);
router.post('/logout', logout);

export default router;