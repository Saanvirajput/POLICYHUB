import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
    Plus, Search, Filter, Shield, Calendar,
    CreditCard, FileText, AlertCircle, ChevronRight,
    Wallet, TrendingUp, AlertTriangle
} from "lucide-react";
import { policyService } from "../../services/policyService";
import { PolicyDetailsModal } from "../components/PolicyDetailsModal";
import { UpgradeModal } from "../components/UpgradeModal";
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

export function UserDashboard() {
    const [policies, setPolicies] = useState<Policy[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("All");
    const [sortBy, setSortBy] = useState("Newest");
    const [showFilterDropdown, setShowFilterDropdown] = useState(false);
    const [showSortDropdown, setShowSortDropdown] = useState(false);
    const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchPolicies();
    }, []);

    const fetchPolicies = async () => {
        try {
            const data = await policyService.getAll();
            setPolicies(data.data || []);
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch policies", err);
            setError("Failed to load your policies. Please try again.");
            setLoading(false);
        }
    };

    const handleViewDetails = (policy: Policy) => {
        setSelectedPolicy(policy);
        setIsModalOpen(true);
    };

    const handleDeletePolicy = async (policyId: string) => {
        try {
            await policyService.delete(policyId);
            setPolicies(prev => prev.filter(p => p._id !== policyId));
        } catch (err) {
            console.error("Failed to delete policy", err);
            alert("Failed to delete policy. Please try again.");
        }
    };

    // Calculate Summary Metrics
    const totalPolicies = policies.length;
    const totalPremium = policies.reduce((sum, p) => sum + (p.premiumAmount || 0), 0);
    const activePolicies = policies.filter(p => p.status === 'Active').length;

    // Upcoming Renewals (Next 30 days)
    const today = new Date();
    const thirtyDaysFromNow = new Date();
    thirtyDaysFromNow.setDate(today.getDate() + 30);

    const upcomingRenewalsCount = policies.filter(p => {
        const dueDate = new Date(p.nextDueDate);
        return dueDate >= today && dueDate <= thirtyDaysFromNow;
    }).length;

    // Filter policies
    let filteredPolicies = policies.filter(p =>
        (filterStatus === "All" || p.status === filterStatus) &&
        (p.provider?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.policyNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.type?.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    // Sort policies
    filteredPolicies.sort((a, b) => {
        switch (sortBy) {
            case "Newest":
                return new Date(b.startDate).getTime() - new Date(a.startDate).getTime();
            case "Oldest":
                return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
            case "Premium: High to Low":
                return (b.premiumAmount || 0) - (a.premiumAmount || 0);
            case "Premium: Low to High":
                return (a.premiumAmount || 0) - (b.premiumAmount || 0);
            case "Next Due":
                return new Date(a.nextDueDate).getTime() - new Date(b.nextDueDate).getTime();
            default:
                return 0;
        }
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            case 'Expired': return 'bg-red-100 text-red-700 border-red-200';
            case 'Grace Period': return 'bg-amber-100 text-amber-700 border-amber-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const handleAddPolicy = () => {
        if (policies.length >= 3) {
            setIsUpgradeModalOpen(true);
        } else {
            navigate("/add-policy");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pt-24 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-12 bg-gray-50/50" onClick={() => { setShowFilterDropdown(false); setShowSortDropdown(false); }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Policy Wallet</h1>
                        <p className="text-gray-500 mt-1">Manage and track all your insurance policies in one place.</p>
                    </div>
                    <button
                        onClick={handleAddPolicy}
                        className="inline-flex items-center justify-center px-4 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25 font-medium gap-2"
                    >
                        <Plus className="w-5 h-5" />
                        Add New Policy
                    </button>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                                <Shield className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Active Policies</p>
                                <h3 className="text-2xl font-bold text-gray-900">{activePolicies} / {totalPolicies}</h3>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                                <Wallet className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Total Annual Premium</p>
                                <h3 className="text-2xl font-bold text-gray-900">₹{totalPremium.toLocaleString()}</h3>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm"
                    >
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-amber-50 text-amber-600 rounded-xl">
                                <AlertTriangle className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">Upcoming Renewals</p>
                                <h3 className="text-2xl font-bold text-gray-900">{upcomingRenewalsCount}</h3>
                                <p className="text-xs text-amber-600 mt-1">Due in next 30 days</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Filters & Search */}
                <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between sticky top-20 z-30">
                    <div className="relative w-full flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search by provider, policy no..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                        />
                    </div>
                    <div className="flex gap-2 w-full md:w-auto relative">
                        {/* Filter Dropdown */}
                        <div className="relative">
                            <button
                                onClick={(e) => { e.stopPropagation(); setShowFilterDropdown(!showFilterDropdown); setShowSortDropdown(false); }}
                                className={`px-4 py-2 border rounded-xl hover:bg-gray-50 flex items-center gap-2 font-medium transition-colors ${filterStatus !== 'All' ? 'border-primary text-primary bg-primary/5' : 'border-gray-200 text-gray-600'}`}
                            >
                                <Filter className="w-4 h-4" />
                                {filterStatus === 'All' ? 'Filter' : filterStatus}
                            </button>
                            {showFilterDropdown && (
                                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                                    {['All', 'Active', 'Expired', 'Grace Period'].map(status => (
                                        <button
                                            key={status}
                                            onClick={() => setFilterStatus(status)}
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${filterStatus === status ? 'text-primary font-medium bg-primary/5' : 'text-gray-700'}`}
                                        >
                                            {status}
                                            {filterStatus === status && <div className="w-2 h-2 rounded-full bg-primary" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Sort Dropdown */}
                        <div className="relative">
                            <button
                                onClick={(e) => { e.stopPropagation(); setShowSortDropdown(!showSortDropdown); setShowFilterDropdown(false); }}
                                className="px-4 py-2 border border-gray-200 rounded-xl hover:bg-gray-50 flex items-center gap-2 text-gray-600 font-medium"
                            >
                                <TrendingUp className="w-4 h-4" />
                                Sort
                            </button>
                            {showSortDropdown && (
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50">
                                    {[
                                        'Newest',
                                        'Oldest',
                                        'Premium: High to Low',
                                        'Premium: Low to High',
                                        'Next Due'
                                    ].map(sort => (
                                        <button
                                            key={sort}
                                            onClick={() => setSortBy(sort)}
                                            className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 flex items-center justify-between ${sortBy === sort ? 'text-primary font-medium bg-primary/5' : 'text-gray-700'}`}
                                        >
                                            {sort}
                                            {sortBy === sort && <div className="w-2 h-2 rounded-full bg-primary" />}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Policy List */}
                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 flex items-center gap-2">
                        <AlertCircle className="w-5 h-5" />
                        {error}
                    </div>
                )}

                {filteredPolicies.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-200">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <FileText className="w-8 h-8 text-gray-400" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No policies found</h3>
                        <p className="text-gray-500 mb-6 max-w-md mx-auto">
                            You haven't added any policies yet. Start tracking your insurance by adding your first policy.
                        </p>
                        <button
                            onClick={handleAddPolicy}
                            className="inline-flex items-center px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors font-medium shadow-lg shadow-primary/25"
                        >
                            Add Your First Policy
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredPolicies.map((policy, index) => (
                            <motion.div
                                key={policy._id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all overflow-hidden"
                            >
                                <div className="p-6">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                                {policy.provider?.[0]?.toUpperCase()}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900 line-clamp-1">{policy.provider}</h3>
                                                <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${getStatusColor(policy.status)}`}>
                                                    {policy.status}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-3 mb-6">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500 flex items-center gap-1.5">
                                                <FileText className="w-4 h-4" /> Policy No
                                            </span>
                                            <span className="font-medium text-gray-900">{policy.policyNumber}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500 flex items-center gap-1.5">
                                                <CreditCard className="w-4 h-4" /> Premium
                                            </span>
                                            <span className="font-medium text-gray-900">₹{policy.premiumAmount?.toLocaleString()}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-500 flex items-center gap-1.5">
                                                <Calendar className="w-4 h-4" /> Next Due
                                            </span>
                                            <span className="font-medium text-gray-900">
                                                {new Date(policy.nextDueDate).toLocaleDateString()}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 pt-4 border-t border-gray-50">
                                        <button
                                            onClick={() => handleViewDetails(policy)}
                                            className="flex-1 py-2 text-sm font-medium text-gray-600 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                                        >
                                            View Details
                                        </button>
                                        <button
                                            onClick={() => handleViewDetails(policy)}
                                            className="p-2 text-gray-400 hover:text-primary hover:bg-gray-50 rounded-lg transition-colors"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Policy Details Modal */}
            <PolicyDetailsModal
                policy={selectedPolicy}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onDelete={handleDeletePolicy}
            />

            {/* Upgrade Modal */}
            <UpgradeModal
                isOpen={isUpgradeModalOpen}
                onClose={() => setIsUpgradeModalOpen(false)}
            />
        </div>
    );
}
