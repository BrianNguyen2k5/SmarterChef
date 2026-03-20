import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const createMessage = async (MaChatBox, senderId, content) => {
  return await prisma.lichSuChat.create({
    data: {
      MaChatBox,   // Đúng tên field trong DB
      MaND: senderId, // Đúng tên field trong DB
      NdungChat: content // Đúng tên field trong DB
    }
  });
};

export default {
    createMessage
}