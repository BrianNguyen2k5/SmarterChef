// là bản đồ chỉ dẫn đường đi
// khi client gọi URL -> chuyển tiếp (map) request đó đến controller tương ứng để xử lý -> và nhận lại repsone

import express from 'express';
import { getUserProfile, updateUserProfile } from '../controllers/userController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Test route
router.get('/', (req, res) => {
  res.json({ message: 'User routes working' });
});

// 1. GET /account/profile - Lấy thông tin profile của user đang login
router.get('/profile', getUserProfile);

// 2. PUT /account/profile - Cập nhật profile
router.put('/profile', updateUserProfile);
// router.put('/profile', authenticateToken, updateUserProfile);

export default router;