import User from '../models/User.js';
import Policy from '../models/Policy.js';

// @desc    Get dashboard stats
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments({ role: 'user' });
        const totalPolicies = await Policy.countDocuments();
        const activePolicies = await Policy.countDocuments({ status: 'Active' });
        const pendingPolicies = await Policy.countDocuments({ status: 'Pending' }); // Assuming 'Pending' status exists or we use something else

        // Calculate compliance or other metrics if needed
        const complianceRating = 98; // Placeholder or calculate based on logic

        res.status(200).json({
            success: true,
            stats: {
                totalUsers,
                totalPolicies,
                activePolicies,
                pendingPolicies,
                complianceRating
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
    try {
        const pageSize = 10;
        const page = Number(req.query.pageNumber) || 1;

        const count = await User.countDocuments({ role: 'user' });
        const users = await User.find({ role: 'user' })
            .select('-password')
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            users,
            page,
            pages: Math.ceil(count / pageSize),
            total: count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get user details with policies
// @route   GET /api/admin/users/:id
// @access  Private/Admin
export const getUserDetails = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const policies = await Policy.find({ user: user._id }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            user,
            policies
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all policies
// @route   GET /api/admin/policies
// @access  Private/Admin
export const getAllPolicies = async (req, res) => {
    try {
        const pageSize = 10;
        const page = Number(req.query.pageNumber) || 1;

        const count = await Policy.countDocuments();
        const policies = await Policy.find({})
            .populate('user', 'name email')
            .limit(pageSize)
            .skip(pageSize * (page - 1))
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            policies,
            page,
            pages: Math.ceil(count / pageSize),
            total: count
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update policy status
// @route   PUT /api/admin/policies/:id/status
// @access  Private/Admin
export const updatePolicyStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const policy = await Policy.findById(req.params.id);

        if (!policy) {
            return res.status(404).json({
                success: false,
                message: 'Policy not found'
            });
        }

        policy.status = status;
        await policy.save();

        res.status(200).json({
            success: true,
            message: 'Policy status updated',
            policy
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
