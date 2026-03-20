import {
    searchUsersService,
    searchFoodsService,
    searchPostsService,
    searchAllService
} from '../services/exploreService.js';

// Search users
export async function searchUsersController(req, res) {
    try {
        const { keyword } = req.query;
        const users = await searchUsersService(keyword);
        if (!users.length) {
            return res.json({ success: true, message: 'Không tìm thấy người dùng nào phù hợp', data: [] });
        }
        res.json({ success: true, data: users });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Lỗi server' });
    }
}

// Search foods
export async function searchFoodsController(req, res) {
    try {
        const { keyword } = req.query;
        const foods = await searchFoodsService(keyword);
        if (!foods.length) {
            return res.json({ success: true, message: 'Không tìm thấy món ăn nào phù hợp', data: [] });
        }
        res.json({ success: true, data: foods });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Lỗi server' });
    }
}

// Search posts
export async function searchPostsController(req, res) {
    try {
        const { keyword } = req.query;
        const posts = await searchPostsService(keyword);
        if (!posts.length) {
            return res.json({ success: true, message: 'Không tìm thấy bài viết nào phù hợp', data: [] });
        }
        res.json({ success: true, data: posts });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Lỗi server' });
    }
}

// Search all
export async function searchAllController(req, res) {
    try {
        const { keyword } = req.query;
        const result = await searchAllService(keyword);

        if (!result.users.length && !result.foods.length && !result.posts.length) {
            return res.json({
                success: true,
                message: 'Không tìm thấy kết quả nào phù hợp',
                data: result
            });
        }

        res.json({ success: true, data: result });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Lỗi server' });
    }
}
