import * as accountService from '../services/accountService.js';

// Lấy danh sách món đã post
export const getUserPosts = async (req, res) => {
  try {
    // Hardcode userId để test, khi có auth thì lấy từ req.user.id
    const userId = 'ND002';
    const { page = 1, pageSize = 10 } = req.query;
    const posts = await accountService.getUserPosts(userId, Number(page), Number(pageSize));
    res.json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load posts', error: error.message });
  }
};

// Lấy danh sách món đã lưu
export const getUserSavedRecipes = async (req, res) => {
  try {
    const userId = 'ND002';
    const { page = 1, pageSize = 10 } = req.query;
    const saved = await accountService.getUserSavedRecipes(userId, Number(page), Number(pageSize));
    res.json({ success: true, data: saved });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to load saved recipes', error: error.message });
  }
};