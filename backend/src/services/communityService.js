import forumPostModel from '../models/communityModel.js';

// Tạo bài viết mới
export const createPost = async ({ text, image, emotion, user_id }) => {
    // Tạo bài viết mới trong cơ sở dữ liệu
    return await forumPostModel.create({
        text,
        image,
        emotion,
        user_id: Number(user_id), // Đảm bảo đúng kiểu Int nếu cần
        createdAt: new Date()
    });
}

export const getAllPosts = async () => {
    return await forumPostModel.getAllPosts();
};

export const getPostByMaND = async (MaND) => {
    return await forumPostModel.getPostByMaND(MaND);
};

// Update later
export const createComment = async ({ MaBaiViet, MaND, text, createdAt }) => {
    return await forumPostModel.createComment({
        MaBaiViet: Number(MaBaiViet),
        MaND: Number(MaND),
        text,
        createdAt: new Date()
    });
};

export default {
    createPost,
    getAllPosts,
    getPostByMaND,
    createComment
};