// nhận request từ routes, gọi service để lấy respone
import * as userService from '../services/userService.js';

// 1. Lấy profile user hiện tại
export const getUserProfile = async (req, res) => {
  try {
    // req.user.id được set bởi middleware authenticateToken
    // const userId = req.user.id; // comment lại, chưa login 
    const userId = "ND002";
    
    const profile = await userService.getProfileById(userId);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'User profile not found'
      });
    }

    res.json({
      success: true,
      data: profile
    });
  } 
  catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch user profile'
    });
  }
};


// 2. Cập nhật profile user
export const updateUserProfile = async (req, res) => {
  try {
    // const userId = req.user.id;
    const userId = "ND002";
    const updateData = req.body;
    
    const updatedProfile = await userService.updateProfileById(userId, updateData);
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: updatedProfile
    });
  } 
  catch (error) {
    console.error('Update user profile error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update user profile',
      error: error.message // Thêm dòng này để xem lỗi gì
    });
  }
};

// 3. Lấy danh sách món ăn đã post


// 4. Lấy danh sách món ăn đã lưu 