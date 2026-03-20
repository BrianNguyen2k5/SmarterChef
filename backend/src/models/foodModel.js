import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

const searchFoods = async (keyword) => {
    return prisma.monAn.findMany({
        where: {
            OR: [
                { TenMonAn: { contains: keyword, mode: 'insensitive' } },
                { MoTaNgan: { contains: keyword, mode: 'insensitive' } }
            ]
        },
        select: {
            MaMonAn: true,
            TenMonAn: true,
            TgiaMonAn: true,
            MoTaNgan: true,
            SoSao: true,
            HinhAnh1: true,
            HinhAnh2: true,
            HinhAnh3: true
        }
    });
};

const findRecipesByUser = async (userId, page = 1, pageSize = 10) => {
    const skip = (page - 1) * pageSize;
    return prisma.monAn.findMany({
        where: { TgiaMonAn: userId },
        skip,
        take: pageSize,
        orderBy: { NgayDang: 'desc' }
    });
};

export default {
    searchFoods,
    findRecipesByUser
};
