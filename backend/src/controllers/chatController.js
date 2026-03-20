import chatService from '../services/chatService.js';

export const getAllChats = async (req, res) => {
    try {
        const { MaND } = req.params;
        const chats = await chatService.getAllChats(MaND);
        return res.status(200).json(chats);
    } catch (error) {
        console.error('Error fetching chats:', error);
        return res.status(500).json({ message: 'Lỗi server khi lấy danh sách chat.' });
    }
};

export const getChatById = async (req, res) => {
    try {
        const { MaND, MaChatBox } = req.params;
        const chat = await chatService.getChatById(MaChatBox, MaND);
        return res.status(200).json(chat);
    } // handle more carefully
    catch (error) {
        console.error('Error fetching chat by ID:', error);
        return res.status(500).json({ message: 'Lỗi server khi lấy chat theo ID.' });
    }
};

// Ngan
export const sendMessage = async (req, res) => {
  try {
    const conversationId = req.params.id;
    const { senderId, content } = req.body;
    const message = await chatService.createMessage(conversationId, senderId, content);
    res.json({ success: true, data: message });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to send message', error: error.message });
  }
};


export const replyAI = async (req, res) => {
  try {
    const conversationId = req.params.id;
    const { userMessage } = req.body;
    // Gọi AI service để lấy reply
    const aiReply = await chatService.getAIReply(conversationId, userMessage);
    res.json({ success: true, data: aiReply });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to get AI reply', error: error.message });
  }
};

export default {
    getAllChats,
    getChatById,
    sendMessage,
    replyAI
};