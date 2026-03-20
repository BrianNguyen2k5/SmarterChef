import { Router } from 'express';
import {
    searchUsersController,
    searchFoodsController,
    searchPostsController,
    searchAllController
} from '../controllers/exploreController.js';

const router = Router();

router.get('/users', searchUsersController);
router.get('/foods', searchFoodsController);
router.get('/posts', searchPostsController);
router.get('/', searchAllController);

export default router;
