import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

// Tạo user mới
export async function createUser(data) {
  return prisma.nguoiDung.create({ data });
}

// Lấy tất cả users
export async function getAllUsers() {
  return prisma.nguoiDung.findMany();
}

// Lấy user theo ID
export async function getUserById(id) {
  return prisma.nguoiDung.findUnique({
    where: { MaND: id }
  });
}

// Cập nhật user
export async function updateUser(id, data) {
  return prisma.nguoiDung.update({
    where: { MaND: id },
    data
  });
}

// Xóa user
export async function deleteUser(id) {
  return prisma.nguoiDung.delete({
    where: { MaND: id }
  });
}

// Test function
async function testDatabase() {
  try {
    console.log('🔍 Testing database operations...');

    // Test 1: Lấy tất cả users
    const allUsers = await getAllUsers();
    console.log('📋 All users:', allUsers);

    // Test 2: Lấy user theo ID
    const user = await getUserById('ND001');
    console.log('👤 User ND001:', user);

    // Test 3: Tạo user mới
    const newUser = await createUser({
      MaND: 'ND999',
      TenND: 'Test User',
      Mail: 'test999@gmail.com',
      MatKhau: 'password123',
      LoaiND: 'USER'
    });
    console.log('✅ Created user:', newUser);

  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect(); // Thêm dòng này để đóng connection
  }
}

testDatabase();



// cách chạy test
// node src/services/testDatabase.js