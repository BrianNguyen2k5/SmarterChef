import * as foodModel from '../models/foodModel.js';
import * as savedFoodModel from '../models/savedFoodModel.js';

// Lấy món đã post
export const getUserPosts = async (userId, page, pageSize) => {
  return await foodModel.findRecipesByUser(userId, page, pageSize);
};

// Lấy món đã lưu
export const getUserSavedRecipes = async (userId, page, pageSize) => {
  return await savedFoodModel.findSavedRecipesByUser(userId, page, pageSize);
};