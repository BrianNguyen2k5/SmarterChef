import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Lấy danh sách món đã lưu của user
export const findSavedRecipesByUser = async (userId, page = 1, pageSize = 10) => {
  const skip = (page - 1) * pageSize;
  return await prisma.monAnLuu.findMany({
    where: { MaND: userId },
    skip,
    take: pageSize,
    include: {
      MonAn: true // Lấy thông tin món ăn đã lưu
    },
    orderBy: { MaMonAn: 'asc' }
  });
};