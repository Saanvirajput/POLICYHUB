import express from 'express';
import {
    getDashboardStats,
    getAllUsers,
    getUserDetails,
    getAllPolicies,
    updatePolicyStatus
} from '../controllers/adminController.js';
import { protect } from '../middleware/auth.js';
import { admin } from '../middleware/admin.js';

const router = express.Router();

// Protect all routes with auth and admin middleware
router.use(protect);
router.use(admin);

router.get('/stats', getDashboardStats);
router.get('/users', getAllUsers);
router.get('/users/:id', getUserDetails);
router.get('/policies', getAllPolicies);
router.put('/policies/:id/status', updatePolicyStatus);

export default router;
