import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();


export const forumPostModel = {
    create: async (data) => {
        return await prisma.forumPost.create({ data }); // Sử dụng Prisma để tạo bài viết
    },
    getAllPosts: async () => {
        return await prisma.forumPost.findMany(); // Lấy tất cả bài viết
    },
    getPostByMaND: async (MaND) => {
        return await prisma.forumPost.findMany({
            where: { MaND }
        }); // Lấy bài viết theo MaND
    },

    createComment: async (data) => {
        return await prisma.forumComment.create({ data }); // Sử dụng Prisma để tạo bình luận
    }
};

export default forumPostModel;
