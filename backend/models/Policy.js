import mongoose from 'mongoose';

const policySchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    provider: {
        type: String,
        required: [true, 'Please specify the insurance provider'],
        trim: true
    },
    policyNumber: {
        type: String,
        required: [true, 'Please provide the policy number'],
        unique: true,
        trim: true
    },
    type: {
        type: String,
        enum: ['Life', 'Health', 'Vehicle', 'Home', 'Travel', 'Other'],
        required: [true, 'Please select a policy type']
    },
    premiumAmount: {
        type: Number,
        required: [true, 'Please enter the premium amount']
    },
    frequency: {
        type: String,
        enum: ['Monthly', 'Quarterly', 'idYearly', 'Yearly'],
        default: 'Yearly'
    },
    startDate: {
        type: Date,
        required: [true, 'Please enter the start date']
    },
    nextDueDate: {
        type: Date,
        required: [true, 'Please enter the next due date']
    },
    sumAssured: {
        type: Number,
        required: [true, 'Please enter the sum assured']
    },
    status: {
        type: String,
        enum: ['Active', 'Expired', 'Lapsed', 'Grace Period'],
        default: 'Active'
    },
    documentUrl: {
        type: String,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Calculate next due date automatically if needed (hook)
policySchema.pre('save', function (next) {
    if (!this.nextDueDate) {
        // Simple logic placeholder: add 1 year to start date
        const date = new Date(this.startDate);
        date.setFullYear(date.getFullYear() + 1);
        this.nextDueDate = date;
    }
    next();
});

export default mongoose.model('Policy', policySchema);
