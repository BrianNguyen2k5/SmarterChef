import * as userModel from '../models/userModel.js';

// Lấy profile theo user ID
export const getProfileById = async (userId) => {
  try {
    const user = await userModel.findUserById(userId);

    if (!user) {
      return null;
    }

    // Loại bỏ thông tin nhạy cảm và format response (matkhau)
    return {
      MaND: user.MaND,
      TenND: user.TenND,
      Mail: user.Mail,
      Avatar: user.Avatar,
      LoaiND: user.LoaiND,
      NgayDangNhap: user.NgayDangNhap,
      // Thống kê
      stats: {
        totalComments: user._count?.lichSuDanhGia || 0,
        totalSavedRecipes: user._count?.monAnLuu || 0
      }
    };
  }
  catch (error) {
    throw new Error(`Error fetching user profile: ${error.message}`);
  }
};

// Cập nhật profile
export const updateProfileById = async (userId, updateData) => {
  try {
    // Validate và filter dữ liệu cho phép update
    const allowedFields = ['TenND', 'Mail', 'Avatar'];
    const filteredData = {};

    for (const field of allowedFields) {
      if (updateData[field] !== undefined) {
        filteredData[field] = updateData[field];
      }
    }

    if (Object.keys(filteredData).length === 0) {
      throw new Error('No valid fields to update');
    }

    const updatedUser = await userModel.updateUserById(userId, filteredData);

    // Return updated profile without sensitive data
    return {
      MaND: updatedUser.MaND,
      TenND: updatedUser.TenND,
      Mail: updatedUser.Mail,
      Avatar: updatedUser.Avatar,
      LoaiND: updatedUser.LoaiND,
      NgayDangNhap: updatedUser.NgayDangNhap
    };
  }
  catch (error) {
    throw new Error(`Error updating user profile: ${error.message}`);
  }
};