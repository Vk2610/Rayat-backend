import express from 'express';
import { createUserProfile, getUserProfile, updateUserProfileController } from '../../controller/user/userProfile.controller.js';
import { verifyToken, requireAdmin, requireSelfOrAdmin } from '../../middleware/auth.middleware.js';

const router = express.Router();

// Route to create a user profile
router.post('/create', verifyToken, requireAdmin, createUserProfile);

// Route to get a user profile by ID
router.get('/:id', verifyToken, requireSelfOrAdmin((req) => req.params.id), getUserProfile);

// Route to update a user profile
router.put('/update/:id', verifyToken, requireSelfOrAdmin((req) => req.params.id), updateUserProfileController);

export default router;