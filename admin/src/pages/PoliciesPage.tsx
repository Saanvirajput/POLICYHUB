import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { FileText, Search, MoreVertical, ShieldCheck, Mail, Calendar, ArrowLeft, Filter, Check, X, AlertCircle } from "lucide-react";
import { Link } from "react-router";
import api from "../api/axios";
import { Policy, User } from "../types";

export function PoliciesPage() {
    const [policies, setPolicies] = useState<Policy[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedPolicy, setSelectedPolicy] = useState<Policy | null>(null);

    const fetchPolicies = async () => {
        try {
            const res = await api.get(`/admin/policies?pageNumber=${page}`);
            setPolicies(res.data.policies);
            setTotalPages(res.data.pages);
        } catch (error) {
            console.error("Failed to fetch policies", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPolicies();
    }, [page]);

    const handleStatusUpdate = async (policyId: string, newStatus: string) => {
        try {
            await api.put(`/admin/policies/${policyId}/status`, { status: newStatus });
            // Optimistic update
            setPolicies(policies.map(p =>
                p._id === policyId ? { ...p, status: newStatus as any } : p
            ));
            setSelectedPolicy(null);
        } catch (error) {
            console.error("Failed to update status", error);
            alert("Failed to update status");
        }
    };

    const filteredPolicies = policies.filter(policy => {
        const matchesSearch = policy.policyNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
            policy.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (typeof policy.user === 'object' && (policy.user as User).name.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesFilter = statusFilter === "All" || policy.status === statusFilter;

        return matchesSearch && matchesFilter;
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <Link to="/dashboard" className="p-2 bg-slate-800 rounded-lg hover:bg-slate-700 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold flex items-center gap-3">
                            <FileText className="w-6 h-6 text-blue-400" />
                            Policy Management
                        </h1>
                        <p className="text-slate-400">View and manage all client policies</p>
                    </div>
                </div>

                <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                    <div className="p-6 border-b border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4 flex-1">
                            <div className="relative w-full md:w-96">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                                <input
                                    type="text"
                                    placeholder="Search policy #, provider, or user..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-700 rounded-xl py-2 pl-12 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                                />
                            </div>
                            <div className="relative">
                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="appearance-none bg-slate-900 border border-slate-700 rounded-xl py-2 pl-4 pr-10 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 cursor-pointer"
                                >
                                    <option value="All">All Status</option>
                                    <option value="Active">Active</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Expired">Expired</option>
                                    <option value="Lapsed">Lapsed</option>
                                </select>
                                <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                            </div>
                        </div>
                        <div className="text-sm text-slate-400">
                            Showing {filteredPolicies.length} policies
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-900/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Policy Info</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">User</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Premium</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {filteredPolicies.map((policy) => (
                                    <motion.tr
                                        key={policy._id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="hover:bg-slate-700/30 transition-colors"
                                    >
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                                                    <FileText className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-white">{policy.policyNumber}</div>
                                                    <div className="text-sm text-slate-400">{policy.provider} • {policy.type}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            {typeof policy.user === 'object' ? (
                                                <Link to={`/users/${(policy.user as User)._id}`} className="hover:text-blue-400 transition-colors">
                                                    <div className="font-medium text-white">{(policy.user as User).name}</div>
                                                    <div className="text-sm text-slate-400">{(policy.user as User).email}</div>
                                                </Link>
                                            ) : (
                                                <span className="text-slate-500">Unknown User</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-white font-medium">₹{policy.premiumAmount?.toLocaleString()}</div>
                                            <div className="text-sm text-slate-400">{policy.frequency}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${policy.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                                                policy.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    'bg-red-500/20 text-red-400'
                                                }`}>
                                                {policy.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right relative">
                                            <button
                                                onClick={() => setSelectedPolicy(selectedPolicy === policy ? null : policy)}
                                                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-700 transition-colors"
                                            >
                                                <MoreVertical className="w-4 h-4" />
                                            </button>

                                            <AnimatePresence>
                                                {selectedPolicy === policy && (
                                                    <motion.div
                                                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                                        className="absolute right-0 top-full mt-2 w-48 bg-slate-800 border border-slate-700 rounded-xl shadow-xl z-20 overflow-hidden"
                                                    >
                                                        <div className="p-2 space-y-1">
                                                            <button
                                                                onClick={() => handleStatusUpdate(policy._id, 'Active')}
                                                                className="w-full text-left px-3 py-2 text-sm text-white hover:bg-slate-700 rounded-lg flex items-center gap-2"
                                                            >
                                                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                                                Mark as Active
                                                            </button>
                                                            <button
                                                                onClick={() => handleStatusUpdate(policy._id, 'Pending')}
                                                                className="w-full text-left px-3 py-2 text-sm text-white hover:bg-slate-700 rounded-lg flex items-center gap-2"
                                                            >
                                                                <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                                                Mark as Pending
                                                            </button>
                                                            <button
                                                                onClick={() => handleStatusUpdate(policy._id, 'Expired')}
                                                                className="w-full text-left px-3 py-2 text-sm text-white hover:bg-slate-700 rounded-lg flex items-center gap-2"
                                                            >
                                                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                                                Mark as Expired
                                                            </button>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </td>
                                    </motion.tr>
                                ))}
                                {filteredPolicies.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-8 text-center text-slate-500">
                                            No policies found matching your filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="p-4 border-t border-slate-700 flex justify-center gap-2">
                            <button
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page === 1}
                                className="px-4 py-2 bg-slate-700 rounded-lg disabled:opacity-50 hover:bg-slate-600 transition-colors"
                            >
                                Previous
                            </button>
                            <span className="px-4 py-2 bg-slate-900 rounded-lg">
                                Page {page} of {totalPages}
                            </span>
                            <button
                                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                                disabled={page === totalPages}
                                className="px-4 py-2 bg-slate-700 rounded-lg disabled:opacity-50 hover:bg-slate-600 transition-colors"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Backdrop for closing popup */}
            {selectedPolicy && (
                <div
                    className="fixed inset-0 z-10"
                    onClick={() => setSelectedPolicy(null)}
                />
            )}
        </div>
    );
}
