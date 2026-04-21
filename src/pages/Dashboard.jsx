import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Users, UserCheck, UserPlus, Clock, TrendingUp, MessageSquare, DollarSign, Wallet, ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../utils/api';
import { cn } from '../utils/cn';
import { 
    LineChart, 
    Line, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer, 
    PieChart, 
    Pie, 
    Cell, 
    AreaChart, 
    Area,
    BarChart,
    Bar,
    Legend
} from 'recharts';

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#64748b', '#8b5cf6', '#0ea5e9'];

const Dashboard = () => {
    const [students, setStudents] = useState([]);
    const [stats, setStats] = useState({
        totalStudents: 0,
        enrolledStudents: 0,
        pendingStudents: 0,
        certifiedStudents: 0
    });
    const [finance, setFinance] = useState({
        totalIncome: 0,
        totalExpenses: 0,
        balance: 0
    });
    const [courseDistribution, setCourseDistribution] = useState([]);
    const [registrationTrend, setRegistrationTrend] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [studentRes, statsRes, financeRes] = await Promise.all([
                api.get('/students'),
                api.get('/students/stats'),
                api.get('/expenses/summary')
            ]);
            
            setStudents(studentRes.data);
            setStats(statsRes.data.summary);
            setFinance(financeRes.data);
            setCourseDistribution(statsRes.data.courseDistribution);
            setRegistrationTrend(statsRes.data.registrationTrend);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        { label: 'Total Students', value: stats.totalStudents, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
        { label: 'Fee Income', value: `Rs. ${finance.totalIncome?.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        { label: 'Total Spending', value: `Rs. ${finance.totalExpenses?.toLocaleString()}`, icon: ArrowDownRight, color: 'text-rose-600', bg: 'bg-rose-50' },
        { label: 'Net Profit', value: `Rs. ${finance.balance?.toLocaleString()}`, icon: Wallet, iconColor: 'text-white', isSpecial: true },
    ];

    return (
        <AdminLayout title="Global Overview">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {statCards.map((stat, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className={cn(
                            "p-6 rounded-[2rem] border shadow-sm flex items-center justify-between",
                            stat.isSpecial ? "bg-linear-to-br from-indigo-600 to-purple-700 text-white border-transparent" : "bg-white border-gray-100"
                        )}
                    >
                        <div className="overflow-hidden">
                            <p className={cn("text-[10px] font-black uppercase tracking-widest mb-1", stat.isSpecial ? "text-indigo-200" : "text-slate-400")}>{stat.label}</p>
                            <h3 className={cn("text-xl font-black truncate", stat.isSpecial ? "text-white" : "text-slate-800")}>{stat.value}</h3>
                        </div>
                        <div className={cn(
                            "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                            stat.isSpecial ? "bg-white/10 backdrop-blur-md" : `${stat.bg} ${stat.color}`
                        )}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Recent Admissions - Full Width */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                <div className="p-6 border-b border-gray-50 flex items-center justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-gray-800">Recent Admissions</h3>
                        <p className="text-sm text-gray-400 mt-0.5">Latest students who applied or enrolled</p>
                    </div>
                    <a href="/admin/students" className="inline-flex items-center gap-1.5 text-sm font-medium text-purple-600 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-xl transition-all">
                        View All →
                    </a>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-3">Student</th>
                                <th className="px-6 py-3">CNIC</th>
                                <th className="px-6 py-3">Course</th>
                                <th className="px-6 py-3">Batch</th>
                                <th className="px-6 py-3">Admission Date</th>
                                <th className="px-6 py-3 text-right">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {stats.totalStudents === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-10 text-center text-gray-400">
                                        No admissions found yet.
                                    </td>
                                </tr>
                            ) : (
                                students.slice(0, 8).map((student, idx) => (
                                    <motion.tr
                                        key={idx}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="hover:bg-purple-50/30 transition-colors"
                                    >
                                        {/* Avatar + Name */}
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center text-purple-600 font-bold text-sm flex-shrink-0">
                                                    {student.studentName?.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">{student.studentName}</p>
                                                    <p className="text-xs text-gray-400">{student.email || student.phoneNumber}</p>
                                                </div>
                                            </div>
                                        </td>
                                        {/* CNIC */}
                                        <td className="px-6 py-4">
                                            <span className="text-sm font-mono text-gray-600">{student.cnic || '—'}</span>
                                        </td>
                                        {/* Course */}
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-gray-700">{student.courseId?.title || student.courseSelection || '—'}</span>
                                        </td>
                                        {/* Batch */}
                                        <td className="px-6 py-4">
                                            {student.batchName ? (
                                                <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded-lg">{student.batchName}</span>
                                            ) : (
                                                <span className="text-xs text-gray-400 italic">Unassigned</span>
                                            )}
                                        </td>
                                        {/* Admission Date */}
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {student.admissionDate || new Date(student.createdAt).toLocaleDateString()}
                                        </td>
                                        {/* Status */}
                                        <td className="px-6 py-4 text-right">
                                            <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${student.enrollmentStatus === 'Enrolled'
                                                    ? 'bg-green-100 text-green-700'
                                                    : student.enrollmentStatus === 'Rejected'
                                                        ? 'bg-red-100 text-red-600'
                                                        : 'bg-amber-100 text-amber-700'
                                                }`}>
                                                {student.enrollmentStatus}
                                            </span>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Growth Trend */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-1">Registration Journey</h3>
                            <p className="text-[10px] text-slate-400 font-bold tracking-widest">ENROLLMENT VELOCITY (LAST 7 DAYS)</p>
                        </div>
                        <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl group-hover:bg-indigo-600 group-hover:text-white transition-all">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                    </div>
                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={registrationTrend.length > 0 ? registrationTrend : [{date: 'No Data', count: 0}]}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis 
                                    dataKey="date" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{fontSize: 9, fontWeight: 700, fill: '#94a3b8'}}
                                    dy={10}
                                />
                                <YAxis 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{fontSize: 9, fontWeight: 700, fill: '#94a3b8'}}
                                />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '12px' }}
                                    itemStyle={{ fontSize: '10px', fontWeight: 'bold', color: '#6366f1' }}
                                />
                                <Area type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Course Distribution */}
                <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 group hover:shadow-md transition-all">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-1">Portfolio Analysis</h3>
                            <p className="text-[10px] text-slate-400 font-bold tracking-widest">COURSE POPULARITY BREAKDOWN</p>
                        </div>
                        <div className="p-3 bg-pink-50 text-pink-600 rounded-2xl group-hover:bg-pink-600 group-hover:text-white transition-all">
                            <Clock className="w-5 h-5" />
                        </div>
                    </div>
                    <div className="h-64 w-full flex flex-col md:flex-row items-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={courseDistribution.length > 0 ? courseDistribution : [{name: 'Empty', value: 1}]}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {(courseDistribution.length > 0 ? courseDistribution : [{name: 'Empty', value: 1}]).map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip 
                                     contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '12px' }}
                                />
                                <Legend 
                                    verticalAlign="middle" 
                                    align="right" 
                                    layout="vertical"
                                    iconType="circle"
                                    wrapperStyle={{ fontSize: '9px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Dashboard;
