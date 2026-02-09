import Policy from '../models/Policy.js';

// @desc    Get all policies
// @route   GET /api/policies
// @access  Private
export const getPolicies = async (req, res) => {
    try {
        const policies = await Policy.find({ user: req.user.id }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: policies.length,
            data: policies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get single policy
// @route   GET /api/policies/:id
// @access  Private
export const getPolicy = async (req, res) => {
    try {
        const policy = await Policy.findById(req.params.id);

        if (!policy) {
            return res.status(404).json({
                success: false,
                message: 'Policy not found'
            });
        }

        // Make sure user owns the policy
        if (policy.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to access this policy'
            });
        }

        res.status(200).json({
            success: true,
            data: policy
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Create new policy
// @route   POST /api/policies
// @access  Private
export const createPolicy = async (req, res) => {
    try {
        // Add user to req.body
        req.body.user = req.user.id;

        const policy = await Policy.create(req.body);

        res.status(201).json({
            success: true,
            data: policy
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                success: false,
                message: 'Policy with this number already exists'
            });
        }
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update policy
// @route   PUT /api/policies/:id
// @access  Private
export const updatePolicy = async (req, res) => {
    try {
        let policy = await Policy.findById(req.params.id);

        if (!policy) {
            return res.status(404).json({
                success: false,
                message: 'Policy not found'
            });
        }

        // Make sure user owns the policy
        if (policy.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to update this policy'
            });
        }

        policy = await Policy.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({
            success: true,
            data: policy
        });
    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Delete policy
// @route   DELETE /api/policies/:id
// @access  Private
export const deletePolicy = async (req, res) => {
    try {
        const policy = await Policy.findById(req.params.id);

        if (!policy) {
            return res.status(404).json({
                success: false,
                message: 'Policy not found'
            });
        }

        // Make sure user owns the policy
        if (policy.user.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({
                success: false,
                message: 'Not authorized to delete this policy'
            });
        }

        await policy.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
