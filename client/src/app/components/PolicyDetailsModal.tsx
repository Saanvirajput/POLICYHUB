import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { X, Edit2, Trash2, Calendar, CreditCard, Shield, FileText, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router";

interface Policy {
    _id: string;
    provider: string;
    policyNumber: string;
    type: string;
    premiumAmount: number;
    frequency: string;
    startDate: string;
    nextDueDate: string;
    sumAssured: number;
    status: string;
}

interface PolicyDetailsModalProps {
    policy: Policy | null;
    isOpen: boolean;
    onClose: () => void;
    onDelete: (id: string) => void;
}

export function PolicyDetailsModal({ policy, isOpen, onClose, onDelete }: PolicyDetailsModalProps) {
    const navigate = useNavigate();
    const [confirmDelete, setConfirmDelete] = useState(false);

    // Reset confirmation state when modal closes or policy changes
    useEffect(() => {
        setConfirmDelete(false);
    }, [isOpen, policy]);

    if (!isOpen || !policy) return null;

    const handleDeleteClick = () => {
        setConfirmDelete(true);
    };

    const handleConfirmDelete = () => {
        onDelete(policy._id);
        onClose();
    };

    const handleCancelDelete = () => {
        setConfirmDelete(false);
    };

    const handleEdit = () => {
        navigate(`/edit-policy/${policy._id}`);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'Expired': return 'bg-red-100 text-red-700 border-red-200';
            case 'Grace Period': return 'bg-amber-100 text-amber-700 border-amber-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden"
                >
                    {/* Header */}
                    <div className="relative bg-gradient-to-br from-primary/5 to-accent/5 p-6 border-b border-gray-100">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 bg-white/50 hover:bg-white rounded-full transition-colors"
                        >
                            <X className="w-5 h-5 text-gray-500" />
                        </button>

                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-primary font-bold text-xl border border-gray-100">
                                {policy.provider?.[0]?.toUpperCase()}
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">{policy.provider}</h2>
                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getStatusColor(policy.status)}`}>
                                    {policy.status}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Body */}
                    <div className="p-6 space-y-6">
                        <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 flex items-center gap-1.5"><FileText className="w-3 h-3" /> Policy Number</label>
                                <p className="font-semibold text-gray-900">{policy.policyNumber}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 flex items-center gap-1.5"><Shield className="w-3 h-3" /> Type</label>
                                <p className="font-medium text-gray-900">{policy.type} Insurance</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 flex items-center gap-1.5"><CreditCard className="w-3 h-3" /> Premium</label>
                                <p className="font-semibold text-gray-900">₹{policy.premiumAmount?.toLocaleString()}</p>
                                <span className="text-xs text-gray-400 capitalize">({policy.frequency})</span>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 flex items-center gap-1.5"><Shield className="w-3 h-3" /> Sum Assured</label>
                                <p className="font-semibold text-gray-900">₹{policy.sumAssured?.toLocaleString()}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 flex items-center gap-1.5"><Calendar className="w-3 h-3" /> Start Date</label>
                                <p className="font-medium text-gray-900">{new Date(policy.startDate).toLocaleDateString()}</p>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs text-gray-500 flex items-center gap-1.5"><Calendar className="w-3 h-3" /> Next Due</label>
                                <p className="font-medium text-gray-900">{new Date(policy.nextDueDate).toLocaleDateString()}</p>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-4 border-t border-gray-100">
                            {confirmDelete ? (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-red-50 p-4 rounded-xl border border-red-100"
                                >
                                    <div className="flex items-center gap-3 mb-3 text-red-800">
                                        <AlertTriangle className="w-5 h-5" />
                                        <p className="font-medium">Are you sure you want to delete?</p>
                                    </div>
                                    <p className="text-sm text-red-600 mb-4 pl-8">This action cannot be undone.</p>
                                    <div className="flex gap-3 pl-8">
                                        <button
                                            onClick={handleCancelDelete}
                                            className="px-4 py-2 bg-white text-gray-700 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            onClick={handleConfirmDelete}
                                            className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors shadow-sm"
                                        >
                                            Yes, Delete
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <div className="flex gap-3">
                                    <button
                                        onClick={handleEdit}
                                        className="flex-1 py-2.5 bg-gray-50 text-gray-700 rounded-xl font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Edit2 className="w-4 h-4" />
                                        Edit Policy
                                    </button>
                                    <button
                                        onClick={handleDeleteClick}
                                        className="flex-1 py-2.5 bg-red-50 text-red-600 rounded-xl font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
