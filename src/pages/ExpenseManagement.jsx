import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { 
    TrendingUp, 
    TrendingDown, 
    DollarSign, 
    Plus, 
    Trash2, 
    Calendar, 
    Filter,
    PieChart as PieChartIcon,
    Wallet,
    ArrowUpRight,
    ArrowDownRight
} from 'lucide-react';
import api from '../utils/api';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer, 
    PieChart, 
    Pie, 
    Cell,
    Legend
} from 'recharts';
import Button from '../components/Button';
import Input from '../components/Input';
import { cn } from '../utils/cn';

const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#64748b', '#ef4444', '#8b5cf6'];

const ExpenseManagement = () => {
    const [expenses, setExpenses] = useState([]);
    const [summary, setSummary] = useState({
        totalIncome: 0,
        totalExpenses: 0,
        balance: 0,
        categoryBreakdown: []
    });
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Misc',
        date: new Date().toISOString().split('T')[0],
        description: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [exRes, sumRes] = await Promise.all([
                api.get('/expenses'),
                api.get('/expenses/summary')
            ]);
            setExpenses(exRes.data);
            setSummary(sumRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = async (e) => {
        e.preventDefault();
        try {
            await api.post('/expenses', formData);
            setShowAddForm(false);
            setFormData({
                title: '',
                amount: '',
                category: 'Misc',
                date: new Date().toISOString().split('T')[0],
                description: ''
            });
            fetchData();
        } catch (error) {
            alert('Error adding expense');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this expense record?')) {
            try {
                await api.delete(`/expenses/${id}`);
                fetchData();
            } catch (error) {
                alert('Error deleting');
            }
        }
    };

    // Prepare Chart Data
    const chartData = [
        { name: 'Income', amount: summary.totalIncome, color: '#10b981' },
        { name: 'Expenses', amount: summary.totalExpenses, color: '#ef4444' }
    ];

    const pieData = summary.categoryBreakdown.map(item => ({
        name: item._id,
        value: item.total
    }));

    return (
        <AdminLayout title="Accounting & Expenses">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Fee Income</p>
                        <h3 className="text-3xl font-black text-slate-800">Rs. {summary.totalIncome.toLocaleString()}</h3>
                        <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs mt-2">
                            <ArrowUpRight className="w-3 h-3" />
                            <span>Fee Collected</span>
                        </div>
                    </div>
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                        <TrendingUp className="w-7 h-7" />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm flex items-center justify-between group hover:shadow-md transition-all">
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Business Expenses</p>
                        <h3 className="text-3xl font-black text-slate-800">Rs. {summary.totalExpenses.toLocaleString()}</h3>
                        <div className="flex items-center gap-1 text-red-500 font-bold text-xs mt-2">
                            <ArrowDownRight className="w-3 h-3" />
                            <span>Spending</span>
                        </div>
                    </div>
                    <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                        <TrendingDown className="w-7 h-7" />
                    </div>
                </div>

                <div className="bg-linear-to-br from-indigo-600 to-purple-700 p-6 rounded-[2rem] shadow-xl text-white flex items-center justify-between">
                    <div>
                        <p className="text-[10px] font-black text-indigo-200 uppercase tracking-widest mb-1">Net Balance</p>
                        <h3 className="text-3xl font-black">Rs. {summary.balance.toLocaleString()}</h3>
                        <div className="flex items-center gap-1 text-indigo-200 font-bold text-xs mt-2">
                            <DollarSign className="w-3 h-3" />
                            <span>Current Prophet</span>
                        </div>
                    </div>
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
                        <Wallet className="w-7 h-7" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                {/* Visualizations */}
                <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Financial Overview</h3>
                            <p className="text-[10px] text-slate-400 font-medium tracking-widest">CASH FLOW VS BURN RATE</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-400">
                           <TrendingUp className="w-5 h-5" />
                        </div>
                    </div>
                    
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700, fill: '#94a3b8'}} />
                                <YAxis hide />
                                <Tooltip 
                                    cursor={{fill: '#f8fafc'}}
                                    contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', padding: '12px'}}
                                />
                                <Bar dataKey="amount" radius={[10, 10, 0, 0]} barSize={60}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white rounded-[2.5rem] p-8 border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-8">
                        <div>
                            <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Expense Breakdown</h3>
                            <p className="text-[10px] text-slate-400 font-medium tracking-widest">BY CATEGORY CHART</p>
                        </div>
                        <div className="p-3 bg-slate-50 rounded-2xl text-slate-400">
                           <PieChartIcon className="w-5 h-5" />
                        </div>
                    </div>
                    
                    <div className="h-[300px] w-full flex flex-col md:flex-row items-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend wrapperStyle={{fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px'}} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-slate-50/50">
                    <div className="flex items-center gap-3">
                        <Wallet className="w-5 h-5 text-indigo-600" />
                        <h3 className="font-bold text-slate-800 uppercase tracking-widest text-xs">Expense Journal</h3>
                    </div>
                    <Button 
                        onClick={() => setShowAddForm(true)}
                        className="bg-[#6b21a8] text-white px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-[#581c87] shadow-lg shadow-purple-500/20"
                    >
                        <Plus className="w-4 h-4" /> Log Expense
                    </Button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-gray-50">
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Transaction</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Category</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Date</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Amount</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {loading ? (
                                <tr className="animate-pulse">
                                    <td colSpan="5" className="px-8 py-20 text-center text-slate-400 uppercase tracking-widest font-black text-xs">Syncing Ledger...</td>
                                </tr>
                            ) : expenses.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="px-8 py-20 text-center text-slate-400 italic">No expense records found.</td>
                                </tr>
                            ) : (
                                expenses.map(expense => (
                                    <tr key={expense._id} className="hover:bg-slate-50/30 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-800">{expense.title}</span>
                                                <span className="text-[10px] text-slate-400 font-medium line-clamp-1">{expense.description || 'No description'}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={cn(
                                                "px-4 py-1 rounded-full text-[9px] font-black tracking-widest uppercase",
                                                expense.category === 'Salaries' ? "bg-indigo-50 text-indigo-600" :
                                                expense.category === 'Rent' ? "bg-amber-50 text-amber-600" :
                                                expense.category === 'Marketing' ? "bg-rose-50 text-rose-600" :
                                                "bg-slate-100 text-slate-600"
                                            )}>
                                                {expense.category}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase">
                                                <Calendar className="w-3 h-3" />
                                                {expense.date}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="font-black text-slate-900">Rs. {expense.amount.toLocaleString()}</span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button 
                                                onClick={() => handleDelete(expense._id)}
                                                className="p-2.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add Expense Modal */}
            {showAddForm && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div 
                        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" 
                        onClick={() => setShowAddForm(false)}
                    ></div>
                    <div className="relative w-full max-w-lg bg-white rounded-[3rem] p-10 overflow-hidden shadow-2xl">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-14 h-14 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600">
                                <Plus className="w-7 h-7" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-800 tracking-tight">LOG EXPENSE</h3>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Update Business Ledger</p>
                            </div>
                        </div>

                        <form onSubmit={handleAdd} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Expense Title</label>
                                <Input 
                                    placeholder="e.g. Server Rent, Electricity Bill" 
                                    value={formData.title}
                                    onChange={e => setFormData({...formData, title: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Amount (Rs.)</label>
                                    <Input 
                                        type="number"
                                        placeholder="0.00"
                                        value={formData.amount}
                                        onChange={e => setFormData({...formData, amount: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                                    <select 
                                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                                        value={formData.category}
                                        onChange={e => setFormData({...formData, category: e.target.value})}
                                    >
                                        <option value="Salaries">Salaries</option>
                                        <option value="Rent">Rent</option>
                                        <option value="Utilities">Utilities</option>
                                        <option value="Marketing">Marketing</option>
                                        <option value="Equipment">Equipment</option>
                                        <option value="Snacks/KU-CH-RA">Snacks/Trash</option>
                                        <option value="Misc">Misc</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Date</label>
                                <Input 
                                    type="date"
                                    value={formData.date}
                                    onChange={e => setFormData({...formData, date: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Notes</label>
                                <textarea 
                                    className="w-full min-h-[100px] px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                                    placeholder="Add details about this spending..."
                                    value={formData.description}
                                    onChange={e => setFormData({...formData, description: e.target.value})}
                                ></textarea>
                            </div>

                            <div className="pt-4 flex gap-4">
                                <button 
                                    type="button"
                                    onClick={() => setShowAddForm(false)}
                                    className="flex-1 h-16 bg-slate-100 text-slate-500 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-slate-200 transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    type="submit"
                                    className="flex-[2] h-16 bg-slate-950 text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-indigo-600 shadow-xl shadow-indigo-200"
                                >
                                    Commit to Ledger
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
};

export default ExpenseManagement;
