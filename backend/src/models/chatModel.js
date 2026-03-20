import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const chatModel = {
    findAll: async (MaND) => {
        return await prisma.ChatBox.findMany({
            where: { MaND }
        });
    },
    findById: async (MaChatBox, MaND) => {
        const MaChatBoxInt = parseInt(MaChatBox, 10); // convert MaChatBox to an integer avoid error
        return await prisma.LichSuChat.findMany({
            where: {
                MaChatBox: MaChatBoxInt,
                MaND
            }
        });
    }
};

export default chatModel;