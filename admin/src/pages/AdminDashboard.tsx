import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Users, FileText, Activity, ShieldCheck, LogOut, Search, Bell, Settings, MoreVertical } from "lucide-react";
import { Link, useNavigate } from "react-router"; // Fixed import from react-router-dom to react-router if using v6/7
import api from "../api/axios";
import { DashboardStats, Policy } from "../types";

export function AdminDashboard() {
    const navigate = useNavigate();
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [recentPolicies, setRecentPolicies] = useState<Policy[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const statsRes = await api.get('/admin/stats');
                setStats(statsRes.data.stats);

                const policiesRes = await api.get('/admin/policies?pageNumber=1');
                setRecentPolicies(policiesRes.data.policies.slice(0, 5));
            } catch (error) {
                console.error("Failed to fetch dashboard data", error);
                // Handle unauthorized error or others
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('adminToken'); // Clear token
        navigate('/');
    };

    const statCards = [
        { title: "Total Users", value: stats?.totalUsers || 0, trend: "+12%", icon: Users, color: "bg-blue-500" },
        { title: "Active Policies", value: stats?.activePolicies || 0, trend: "+5%", icon: FileText, color: "bg-green-500" },
        { title: "Pending Review", value: stats?.pendingPolicies || 0, trend: "-8%", icon: Activity, color: "bg-yellow-500" },
        { title: "Compliance Rating", value: `${stats?.complianceRating || 0}%`, trend: "+2%", icon: ShieldCheck, color: "bg-purple-500" },
    ];

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-900 flex items-center justify-center text-white">
                <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-900 text-white flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-800 border-r border-slate-700 hidden md:flex flex-col">
                <div className="p-6">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                            <ShieldCheck className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold tracking-tight">PolicyHub</span>
                    </div>

                    <nav className="space-y-2">
                        <div className="flex items-center gap-3 px-4 py-3 bg-blue-600 rounded-xl text-white font-medium cursor-pointer">
                            <Activity className="w-5 h-5" />
                            Dashboard
                        </div>
                        <Link to="/users" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-colors">
                            <Users className="w-5 h-5" />
                            User Management
                        </Link>
                        <Link to="/policies" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-colors">
                            <FileText className="w-5 h-5" />
                            Policies
                        </Link>
                        <div className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-colors cursor-pointer">
                            <Settings className="w-5 h-5" />
                            Settings
                        </div>
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-slate-700">
                    <button onClick={handleLogout} className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors w-full">
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
                {/* Header */}
                <header className="h-20 bg-slate-800/50 backdrop-blur-xl border-b border-slate-700 flex items-center justify-between px-8 sticky top-0 z-10">
                    <div className="flex items-center gap-4 w-96">
                        <Search className="w-5 h-5 text-slate-500" />
                        <input
                            type="text"
                            placeholder="Search users, policies, or logs..."
                            className="bg-transparent border-none focus:ring-0 text-white placeholder:text-slate-500 w-full"
                        />
                    </div>
                    <div className="flex items-center gap-6">
                        <button className="relative">
                            <Bell className="w-5 h-5 text-slate-400 hover:text-white transition-colors" />
                            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                        </button>
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full" />
                            <span className="font-medium text-sm">Admin User</span>
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold mb-2">Dashboard Overview</h1>
                        <p className="text-slate-400">Welcome back, here's what's happening today.</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {statCards.map((stat, index) => (
                            <motion.div
                                key={stat.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-slate-800 p-6 rounded-2xl border border-slate-700"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-3 rounded-xl ${stat.color} bg-opacity-20`}>
                                        <stat.icon className={`w-6 h-6 text-${stat.color.split('-')[1]}-400`} />
                                    </div>
                                    <span className={`text-sm font-medium ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'
                                        }`}>
                                        {stat.trend}
                                    </span>
                                </div>
                                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                                <p className="text-sm text-slate-400">{stat.title}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Recent Activity Table */}
                    <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
                        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
                            <h2 className="text-lg font-bold">Recent Policy Updates</h2>
                            <Link to="/policies" className="text-blue-400 text-sm font-medium hover:text-blue-300">View All</Link>
                        </div>
                        <table className="w-full">
                            <thead className="bg-slate-900/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Policy Number</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {recentPolicies.map((policy) => (
                                    <tr key={policy._id} className="hover:bg-slate-700/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <span className="font-medium text-white">{policy.policyNumber}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                                            {policy.type}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${policy.status === 'Active' ? 'bg-green-500/20 text-green-400' :
                                                policy.status === 'Pending' ? 'bg-yellow-500/20 text-yellow-400' :
                                                    'bg-red-500/20 text-red-400'
                                                }`}>
                                                {policy.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-slate-400">
                                            {new Date(policy.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <button className="text-slate-400 hover:text-white">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {recentPolicies.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-4 text-center text-slate-400">
                                            No recent policies found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
