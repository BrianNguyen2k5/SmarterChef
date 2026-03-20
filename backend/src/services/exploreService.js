import userModel from '../models/userModel.js';
import foodModel from '../models/foodModel.js';
import forumPostModel from '../models/forumPostModel.js';

export async function searchUsersService(keyword) {
    if (!keyword || keyword.trim() === '') return [];
    const cleanKeyword = keyword.trim().replace(/\s+/g, ' ');
    return userModel.searchUsers(cleanKeyword);
}

export async function searchFoodsService(keyword) {
    if (!keyword || keyword.trim() === '') return [];
    const cleanKeyword = keyword.trim().replace(/\s+/g, ' ');
    return foodModel.searchFoods(cleanKeyword);
}

export async function searchPostsService(keyword) {
    if (!keyword || keyword.trim() === '') return [];
    const cleanKeyword = keyword.trim().replace(/\s+/g, ' ');
    return forumPostModel.searchPosts(cleanKeyword);
}

// All
export async function searchAllService(keyword) {
    if (!keyword || keyword.trim() === '') {
        return { users: [], foods: [], posts: [] };
    }
    const cleanKeyword = keyword.trim().replace(/\s+/g, ' ');

    const [users, foods, posts] = await Promise.all([
        userModel.searchUsers(cleanKeyword),
        foodModel.searchFoods(cleanKeyword),
        forumPostModel.searchPosts(cleanKeyword),
    ]);

    return { users, foods, posts };
}
