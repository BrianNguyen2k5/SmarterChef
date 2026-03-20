import express from 'express';
import chatController from '../controllers/chatController.js';

const router = express.Router();

router.get('/:MaND', chatController.getAllChats);
router.get('/:MaND/:MaChatBox', chatController.getChatById);

// Ngan
router.post('/chats/:id/message', chatController.sendMessage);
router.post('/chats/:id/reply', chatController.replyAI);

export default router;