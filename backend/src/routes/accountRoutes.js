import express from 'express';
import { getUserPosts, getUserSavedRecipes } from '../controllers/accountController.js';

const router = express.Router();

// Test route
router.get('/', (req, res) => {
  res.json({ message: 'User routes working' });
});

// Lấy danh sách món đã post
router.get('/posts', getUserPosts);

// Lấy danh sách món đã lưu
router.get('/saved', getUserSavedRecipes);

export default router;