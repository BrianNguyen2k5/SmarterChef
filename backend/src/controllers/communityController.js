import communityService from '../services/communityService.js';

export const createPost = async (req, res) => {
    try {
        const { text, image, emotion, user_id } = req.body; // Lấy dữ liệu từ body
        if (!text || !user_id) {
            return res.status(400).json({ message: 'Text và user_id là bắt buộc.' });
        }

        // Gọi service để tạo bài viết
        const newPost = await communityService.createPost({ text, image, emotion, user_id });
        
        return res.status(201).json(newPost);
    }
    catch (error) {
        console.error('Error creating post:', error);
        return res.status(500).json({ message: 'Lỗi server khi tạo bài viết.' });
    }
};

export const getAllPosts = async (req, res) => {
    try {
        const posts = await communityService.getAllPosts();
        return res.status(200).json(posts);
    } catch (error) {
        console.error('Error fetching posts:', error);
        return res.status(500).json({ message: 'Lỗi server khi lấy danh sách bài viết.' });
    }
};

export const getPostByMaND = async (req, res) => {
    try {
        const { MaND } = req.params;
        const posts = await communityService.getPostByMaND(MaND);
        return res.status(200).json(posts);
    } catch (error) {
        console.error('Error fetching posts by MaND:', error);
        return res.status(500).json({ message: 'Lỗi server khi lấy bài viết theo MaND.' });
    }
};

// Update later
export const createComment = async (req, res) => {
    try {
        const { MaBaiViet, MaND, text } = req.body;
        if (!MaBaiViet || !MaND || !text) {
            return res.status(400).json({ message: 'MaBaiViet, MaND và text là bắt buộc.' });
        }

        const newComment = await communityService.createComment({ MaBaiViet, MaND, text });
        return res.status(201).json(newComment);
    } catch (error) {
        console.error('Error creating comment:', error);
        return res.status(500).json({ message: 'Lỗi server khi tạo bình luận.' });
    }
};

export default {
    createPost,
    getAllPosts,
    getPostByMaND,
    createComment
};