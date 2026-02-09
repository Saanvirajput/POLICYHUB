import express from 'express';
import {
    getPolicies,
    getPolicy,
    createPolicy,
    updatePolicy,
    deletePolicy
} from '../controllers/policyController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected
router.use(protect);

router.route('/')
    .get(getPolicies)
    .post(createPolicy);

router.route('/:id')
    .get(getPolicy)
    .put(updatePolicy)
    .delete(deletePolicy);

export default router;
