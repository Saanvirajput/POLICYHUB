import { motion } from "motion/react";
import { Users, FileText, Activity, ShieldCheck, LogOut, Search, Bell, Settings, MoreVertical } from "lucide-react";
import { Link } from "react-router";

export function AdminDashboard() {
    const stats = [
        { title: "Total Users", value: "1,234", trend: "+12%", icon: Users, color: "bg-blue-500" },
        { title: "Active Policies", value: "856", trend: "+5%", icon: FileText, color: "bg-green-500" },
        { title: "Pending Review", value: "42", trend: "-8%", icon: Activity, color: "bg-yellow-500" },
        { title: "Compliance Rating", value: "98%", trend: "+2%", icon: ShieldCheck, color: "bg-purple-500" },
    ];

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
                        <a href="#" className="flex items-center gap-3 px-4 py-3 bg-blue-600 rounded-xl text-white font-medium">
                            <Activity className="w-5 h-5" />
                            Dashboard
                        </a>
                        <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-colors">
                            <Users className="w-5 h-5" />
                            User Management
                        </a>
                        <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-colors">
                            <FileText className="w-5 h-5" />
                            Policies
                        </a>
                        <a href="#" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-xl transition-colors">
                            <Settings className="w-5 h-5" />
                            Settings
                        </a>
                    </nav>
                </div>

                <div className="mt-auto p-6 border-t border-slate-700">
                    <Link to="/" className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors">
                        <LogOut className="w-5 h-5" />
                        Sign Out
                    </Link>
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
                        {stats.map((stat, index) => (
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
                            <button className="text-blue-400 text-sm font-medium hover:text-blue-300">View All</button>
                        </div>
                        <table className="w-full">
                            <thead className="bg-slate-900/50">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Policy Name</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Author</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-4 text-right text-xs font-medium text-slate-400 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-700">
                                {[1, 2, 3, 4, 5].map((item) => (
                                    <tr key={item} className="hover:bg-slate-700/30 transition-colors">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                                                    <FileText className="w-4 h-4" />
                                                </div>
                                                <span className="font-medium">Data Privacy Policy v2.{item}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-slate-300">
                                            Sarah Connor
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-400">
                                                Active
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-slate-400">
                                            Oct 24, 2025
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                            <button className="text-slate-400 hover:text-white">
                                                <MoreVertical className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}
