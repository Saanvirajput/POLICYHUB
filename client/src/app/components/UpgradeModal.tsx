import { motion, AnimatePresence } from "motion/react";
import { X, Crown, Check } from "lucide-react";
import { Link } from "react-router";

interface UpgradeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
                >
                    <div className="relative p-6 text-center">
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Crown className="w-8 h-8 text-amber-600" />
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 mb-2">Upgrade to Pro</h2>
                        <p className="text-gray-600 mb-8">
                            You've reached the limit of 3 policies on the Free plan. Upgrade now to manage unlimited policies.
                        </p>

                        <div className="space-y-3 mb-8 text-left bg-gray-50 p-4 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span className="text-sm text-gray-700">Unlimited policies</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span className="text-sm text-gray-700">Advanced analytics</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <Check className="w-3 h-3 text-emerald-600" />
                                </div>
                                <span className="text-sm text-gray-700">Priority support</span>
                            </div>
                        </div>

                        <Link
                            to="/pricing"
                            className="block w-full py-3 px-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg shadow-orange-500/25"
                        >
                            View Plans & Pricing
                        </Link>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
