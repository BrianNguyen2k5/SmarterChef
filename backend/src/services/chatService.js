import chatModel from '../models/chatModel.js';

import conversationModel from '../models/conversationModel.js'; // Đúng: dùng conversationModel cho message
import aiService from './aiService.js'; // Đúng: dùng aiService cho AI reply

export const getAllChats = async (MaND) => {
    return await chatModel.findAll(MaND);
};

export const getChatById = async (MaChatBox, MaND) => {
    return await chatModel.findById(MaChatBox, MaND);
};

// Ngan
export const createMessage = async (conversationId, senderId, content) => {
  return await conversationModel.createMessage(conversationId, senderId, content);
};

export const getAIReply = async (conversationId, userMessage) => {
  // Gọi AI model
  const aiReplyText = await aiService.getReply(userMessage);
  // Lưu vào DB
  const aiMessage = await conversationModel.createMessage(conversationId, 'AI', aiReplyText);
  return aiMessage;
};

export default {
    getAllChats,
    getChatById,
    createMessage,
    getAIReply
};