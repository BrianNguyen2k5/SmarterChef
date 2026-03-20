import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

/**
 * Tạo user mới
 * Prisma sẽ tự tăng MaND (autoincrement)
 */
const createUser = async ({ username, email, password }) => {
    // Lấy MaND lớn nhất hiện có
    const lastUser = await prisma.nguoiDung.findFirst({
        orderBy: { MaND: 'desc' },
        select: { MaND: true }
    });

    const newMaND = lastUser ? lastUser.MaND + 1 : 1;

    return prisma.nguoiDung.create({
        data: {
            MaND: newMaND,        // gán thủ công
            TenND: username,
            Mail: email,
            MatKhau: password,
            LoaiND: 2,
            Avatar: 'default.jpg',
            TrangThai: 'active',
            NgayDangKy: new Date()
        }
    });
};

/**
 * Tìm user theo email hoặc username
 */
const findUserByEmailOrUsername = async (identifier) => {
    return prisma.nguoiDung.findFirst({
        where: {
            OR: [
                { Mail: identifier },
                { TenND: identifier }
            ]
        }
    });
};

/**
 * Lấy tất cả user
 */
const getAllUsers = async () => prisma.nguoiDung.findMany();

/**
 * Xoá user theo MaND
 */
const deleteUserById = async (MaND) => prisma.nguoiDung.delete({ where: { MaND } });

/**
 * Tìm kiếm user theo keyword (TenND hoặc Mail)
 */
const searchUsers = async (keyword) => prisma.nguoiDung.findMany({
    where: {
        OR: [
            { TenND: { contains: keyword, mode: 'insensitive' } },
            { Mail: { contains: keyword, mode: 'insensitive' } }
        ]
    },
    select: { MaND: true, TenND: true, Mail: true, Avatar: true }
});

/**
 * Tìm user theo ID: hiển thị thông tin + thống kê
 */
const findUserById = async (userId) => {
    return prisma.nguoiDung.findUnique({
        where: { MaND: userId },
        select: {
            MaND: true,
            TenND: true,
            Mail: true,
            Avatar: true,
            LoaiND: true,
            TrangThai: true,
            NgayDangKy: true,
            OnlineMoiNhat: true,
            _count: {
                select: {
                    LichSuDanhGia: true,
                    MonAnLuu: true
                }
            }
        }
    });
};

/**
 * Cập nhật thông tin user
 */
const updateUserById = async (userId, updateData) => {
    return prisma.nguoiDung.update({
        where: { MaND: userId },
        data: updateData
    });
};

export default {
    createUser,
    findUserByEmailOrUsername,
    getAllUsers,
    deleteUserById,
    searchUsers,
    findUserById,
    updateUserById
};
