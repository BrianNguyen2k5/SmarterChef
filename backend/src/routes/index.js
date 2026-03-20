import express from 'express';
// import accountRoutes from './accountRoutes.js';
import authRoutes from './authRoutes.js';
import chatRoutes from './chatRoutes.js';
import communityRoutes from './communityRoutes.js';
// import fileRoutes from './fileRoutes.js';
// import exploreRoutes from './exploreRoutes.js';
import searchRouters from './searchRoutes.js';
// import recipeRoutes from './recipeRoutes.js';
// import userRoutes from './userRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
// router.use('/account', accountRoutes);
router.use('/chat', chatRoutes);
router.use('/community', communityRoutes);
router.use('/search', searchRouters);
// router.use('/files', fileRoutes);
// router.use('/explore', exploreRoutes);
// router.use('/recipes', recipeRoutes);
// router.use('/reviews', reviewRoutes);
// router.use('/users', userRoutes);

export default router;