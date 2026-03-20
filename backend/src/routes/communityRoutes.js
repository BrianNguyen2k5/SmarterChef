import express from 'express';
import communityController from '../controllers/communityController.js';

const router = express.Router();

router.post('/posts/', communityController.createPost);
router.get('/posts/all', communityController.getAllPosts);
router.get('/posts/:MaND', communityController.getPostByMaND);
// router.get('/posts/:MaND/:MaBaiViet', communityController.getPostByMaND); // Do later

router.post('/comments/', communityController.createComment);
// router.get('/comments/:MaBaiViet', communityController.getCommentsByMaBaiViet); //Do later
// router.patch('/comments/:MaBinhLuan', communityController.updateComment); // Do later
// router.delete('/comments/:MaBinhLuan', communityController.deleteComment); // Do later

export default router;