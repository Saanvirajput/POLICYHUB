import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";
import { motion } from "motion/react";
import { User, ShieldCheck, Mail, Phone, Building, Calendar, ArrowLeft, FileText, Download } from "lucide-react";
import api from "../api/axios";
import { User as UserType, Policy } from "../types";

export function UserDetailPage() {
    const { id } = useParams();
    const [user, setUser] = useState<UserType | null>(null);
    const [policies, setPolicies] = useState<Policy[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUserDetails = async () => {
            try {
                const res = await api.get(`/admin/users/${id}`);
                setUser(res.data.user);
                setPolicies(res.data.policies);
            } catch (error) {
                console.error("Failed to fetch user details", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchUserDetails();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center text-white gap-4">
                <h2 className="text-2xl font-bold">User Not Found</h2>
                <Link to="/users" className="text-blue-400 hover:text-blue-300 flex items-center gap-2">
                    <ArrowLeft className="w-5 h-5" />
                    Back to Users
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 text-white p-8">
            <div className="max-w-6xl mx-auto">
                <Link to="/users" className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                    Back to User Management
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* User Profile Card */}
                    <div className="lg:col-span-1">
                        <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 sticky top-8">
                            <div className="flex flex-col items-center text-center mb-8">
                                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-3xl font-bold text-white mb-4 shadow-lg shadow-blue-500/20">
                                    {user.name.charAt(0)}
                                </div>
                                <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
                                <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium">
                                    {user.role.toUpperCase()}
                                </span>
                            </div>

                            <div className="space-y-4">
                                <div className="flex items-center gap-3 text-slate-300 p-3 bg-slate-900/50 rounded-xl">
                                    <Mail className="w-5 h-5 text-slate-500" />
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-500">Email Address</span>
                                        <span className="text-sm">{user.email}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300 p-3 bg-slate-900/50 rounded-xl">
                                    <Phone className="w-5 h-5 text-slate-500" />
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-500">Phone Number</span>
                                        <span className="text-sm">{user.phone || 'Not provided'}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300 p-3 bg-slate-900/50 rounded-xl">
                                    <Building className="w-5 h-5 text-slate-500" />
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-500">Company</span>
                                        <span className="text-sm">{user.company || 'Not provided'}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-slate-300 p-3 bg-slate-900/50 rounded-xl">
                                    <Calendar className="w-5 h-5 text-slate-500" />
                                    <div className="flex flex-col">
                                        <span className="text-xs text-slate-500">Joined Date</span>
                                        <span className="text-sm">{new Date(user.createdAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Client Linkage / Policies */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <ShieldCheck className="w-5 h-5 text-blue-400" />
                                Linked Policies
                            </h2>
                            <span className="px-3 py-1 bg-slate-800 rounded-lg text-sm text-slate-400 border border-slate-700">
                                Total: {policies.length}
                            </span>
                        </div>

                        {policies.length === 0 ? (
                            <div className="bg-slate-800 rounded-2xl border border-slate-700 p-12 text-center text-slate-400">
                                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                                <h3 className="text-lg font-medium text-white mb-2">No Policies Found</h3>
                                <p>This user hasn't added any insurance policies yet.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {policies.map((policy) => (
                                    <motion.div
                                        key={policy._id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden hover:border-blue-500/50 transition-colors"
                                    >
                                        <div className="p-6">
                                            <div className="flex items-start justify-between mb-4">
                                                <div>
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <h3 className="font-bold text-lg">{policy.provider}</h3>
                                                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${policy.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                                                            policy.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                                                'bg-red-500/20 text-red-400'
                                                            }`}>
                                                            {policy.status}
                                                        </span>
                                                    </div>
                                                    <p className="text-slate-400 text-sm">{policy.type} Insurance • #{policy.policyNumber}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-2xl font-bold text-white">₹{policy.premiumAmount?.toLocaleString()}</p>
                                                    <p className="text-xs text-slate-500">{policy.frequency}</p>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-3 gap-4 py-4 border-t border-slate-700/50">
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Sum Assured</p>
                                                    <p className="font-medium">₹{policy.sumAssured?.toLocaleString()}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Start Date</p>
                                                    <p className="font-medium">{new Date(policy.startDate).toLocaleDateString()}</p>
                                                </div>
                                                <div>
                                                    <p className="text-xs text-slate-500 mb-1">Next Due</p>
                                                    <p className="font-medium text-blue-400">{new Date(policy.nextDueDate).toLocaleDateString()}</p>
                                                </div>
                                            </div>

                                            {policy.documentUrl && (
                                                <div className="pt-4 border-t border-slate-700/50 flex justify-end">
                                                    <a
                                                        href={policy.documentUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 font-medium"
                                                    >
                                                        <Download className="w-4 h-4" />
                                                        Download Policy Document
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
