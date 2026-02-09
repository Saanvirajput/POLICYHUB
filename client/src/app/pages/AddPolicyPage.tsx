import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {
    ArrowLeft, Upload, Calendar, CreditCard,
    Shield, FileText, Check, AlertCircle
} from "lucide-react";
import { policyService } from "../../services/policyService";

export function AddPolicyPage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        provider: "",
        policyNumber: "",
        type: "Life",
        premiumAmount: "",
        frequency: "Yearly",
        startDate: "",
        nextDueDate: "",
        sumAssured: "",
    });

    useEffect(() => {
        if (isEditing && id) {
            fetchPolicyDetails(id);
        }
    }, [isEditing, id]);

    const fetchPolicyDetails = async (policyId: string) => {
        try {
            setLoading(true);
            const data = await policyService.getById(policyId);
            const policy = data.data; // adjust based on API response structure

            // Format dates for input fields (YYYY-MM-DD)
            const formatDate = (dateString: string) => {
                if (!dateString) return "";
                return new Date(dateString).toISOString().split('T')[0];
            };

            setFormData({
                provider: policy.provider,
                policyNumber: policy.policyNumber,
                type: policy.type,
                premiumAmount: policy.premiumAmount.toString(),
                frequency: policy.frequency,
                startDate: formatDate(policy.startDate),
                nextDueDate: formatDate(policy.nextDueDate),
                sumAssured: policy.sumAssured.toString(),
            });
        } catch (err) {
            console.error("Failed to fetch policy details", err);
            setError("Failed to load policy details.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const payload = {
                ...formData,
                premiumAmount: Number(formData.premiumAmount),
                sumAssured: Number(formData.sumAssured)
            };

            if (isEditing && id) {
                await policyService.update(id, payload);
            } else {
                await policyService.create(payload);
            }
            navigate("/dashboard");
        } catch (err: any) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            setError((err as any).response?.data?.message || `Failed to ${isEditing ? 'update' : 'add'} policy. Please try again.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50/50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <button
                    onClick={() => navigate("/dashboard")}
                    className="flex items-center text-gray-500 hover:text-gray-900 mb-6 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Dashboard
                </button>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-2xl shadow-xl overflow-hidden"
                >
                    <div className="bg-primary/5 p-6 border-b border-primary/10">
                        <h1 className="text-2xl font-bold text-gray-900">{isEditing ? "Edit Policy" : "Add New Policy"}</h1>
                        <p className="text-gray-500 mt-1">{isEditing ? "Update your policy details." : "Enter the details of your insurance policy to track it."}</p>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-6">
                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-2">
                                <AlertCircle className="w-5 h-5" />
                                {error}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Provider */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Insurance Provider *</label>
                                <div className="relative">
                                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="provider"
                                        required
                                        value={formData.provider}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                                        placeholder="e.g. LIC, HDFC Ergo"
                                    />
                                </div>
                            </div>

                            {/* Policy Number */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Policy Number *</label>
                                <div className="relative">
                                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        name="policyNumber"
                                        required
                                        value={formData.policyNumber}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                                        placeholder="e.g. POL-123456789"
                                    />
                                </div>
                            </div>

                            {/* Policy Type */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Policy Type *</label>
                                <select
                                    name="type"
                                    value={formData.type}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
                                >
                                    <option value="Life">Life Insurance</option>
                                    <option value="Health">Health Insurance</option>
                                    <option value="Vehicle">Vehicle Insurance</option>
                                    <option value="Home">Home Insurance</option>
                                    <option value="Travel">Travel Insurance</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>

                            {/* Premium Amount */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Premium Amount (₹) *</label>
                                <div className="relative">
                                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="number"
                                        name="premiumAmount"
                                        required
                                        min="0"
                                        value={formData.premiumAmount}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                                        placeholder="0.00"
                                    />
                                </div>
                            </div>

                            {/* Frequency */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Premium Frequency</label>
                                <select
                                    name="frequency"
                                    value={formData.frequency}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all bg-white"
                                >
                                    <option value="Monthly">Monthly</option>
                                    <option value="Quarterly">Quarterly</option>
                                    <option value="Yearly">Yearly</option>
                                </select>
                            </div>

                            {/* Sum Assured */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Sum Assured (₹) *</label>
                                <div className="relative">
                                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="number"
                                        name="sumAssured"
                                        required
                                        min="0"
                                        value={formData.sumAssured}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                                        placeholder="10,00,000"
                                    />
                                </div>
                            </div>

                            {/* Start Date */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Policy Start Date *</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="date"
                                        name="startDate"
                                        required
                                        value={formData.startDate}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                                    />
                                </div>
                            </div>

                            {/* Next Due Date */}
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Next Due Date *</label>
                                <div className="relative">
                                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="date"
                                        name="nextDueDate"
                                        required
                                        value={formData.nextDueDate}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-gray-400"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* File Upload Placeholder */}
                        <div className="p-6 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-gray-100 transition-colors">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-3">
                                <Upload className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="font-semibold text-gray-900">Upload Policy Document</h3>
                            <p className="text-sm text-gray-500 mt-1">Drag and drop your PDF here, or click to browse</p>
                            <p className="text-xs text-gray-400 mt-2">(Feature coming soon)</p>
                        </div>

                        <div className="pt-4 flex gap-4">
                            <button
                                type="button"
                                onClick={() => navigate("/dashboard")}
                                className="flex-1 py-3.5 border border-gray-200 text-gray-600 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 py-3.5 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    isEditing ? "Updating Policy..." : "Saving Policy..."
                                ) : (
                                    <>
                                        {isEditing ? "Update Policy" : "Save Policy"}
                                        <Check className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
