import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const searchPosts = async (keyword) => {
    return prisma.baiVietForum.findMany({
        where: {
            NoiDungViet: { contains: keyword, mode: 'insensitive' }
        },
        select: {
            MaBaiViet: true,
            NoiDungViet: true,
            NgayViet: true,
            nguoiViet: {
                select: {
                    MaND: true,
                    TenND: true,
                    Avatar: true
                }
            }
        }
    });
};

export default { searchPosts };
