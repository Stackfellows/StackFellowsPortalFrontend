import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { 
    Coins, 
    Search, 
    ArrowRight, 
    History, 
    Plus, 
    CheckCircle2, 
    AlertCircle,
    User,
    Calendar,
    FileText,
    TrendingUp,
    Clock
} from 'lucide-react';
import api from '../utils/api';
import Button from '../components/Button';
import Input from '../components/Input';
import { cn } from '../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

const FeeLedger = () => {
    const [students, setStudents] = useState([]);
    const [stats, setStats] = useState({
        totalPotential: 0,
        totalCollected: 0,
        totalRemaining: 0
    });
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    
    // Add Payment Modal State
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [feeAdjustment, setFeeAdjustment] = useState({
        totalFee: '',
        discountAmount: ''
    });
    const [paymentForm, setPaymentForm] = useState({
        amount: '',
        date: new Date().toISOString().split('T')[0],
        note: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [stdRes, statsRes] = await Promise.all([
                api.get('/students'),
                api.get('/students/stats')
            ]);
            setStudents(stdRes.data);
            setStats(statsRes.data.summary);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateFee = async () => {
        try {
            await api.put(`/students/${selectedStudent._id}/fee`, feeAdjustment);
            fetchData();
            // Refresh local selected student to see new numbers
            const updated = students.find(s => s._id === selectedStudent._id);
            if (updated) {
                const newObj = { ...updated, ...feeAdjustment };
                setSelectedStudent(newObj);
            }
        } catch (error) {
            console.error('Error updating fee structure:', error);
            alert(error.response?.data?.message || 'Error updating fee structure');
        }
    };

    const handleAddPayment = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/students/${selectedStudent._id}/payment`, paymentForm);
            setSelectedStudent(null);
            setPaymentForm({ amount: '', date: new Date().toISOString().split('T')[0], note: '' });
            fetchData();
        } catch (error) {
            console.error('Error updating payment records:', error);
            alert(error.response?.data?.message || 'Error updating payment records');
        }
    };

    const filteredStudents = students.filter(s => 
        s.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.rollNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.cnic?.includes(searchTerm)
    );

    return (
        <AdminLayout title="Student Fee Ledger">
            {/* Top Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg uppercase tracking-widest">Total Collected</span>
                    </div>
                    <h3 className="text-3xl font-black text-slate-800">Rs. {stats.totalCollected?.toLocaleString()}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Realized Revenue</p>
                </div>

                <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm group hover:shadow-md transition-all">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl">
                            <Clock className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black text-amber-500 bg-amber-50 px-2 py-1 rounded-lg uppercase tracking-widest">Receivables</span>
                    </div>
                    <h3 className="text-3xl font-black text-slate-800">Rs. {stats.totalRemaining?.toLocaleString()}</h3>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Pending Installments</p>
                </div>

                <div className="bg-linear-to-br from-indigo-600 to-purple-700 p-6 rounded-[2rem] shadow-xl text-white">
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-white/10 rounded-2xl backdrop-blur-md">
                            <Coins className="w-6 h-6" />
                        </div>
                        <span className="text-[10px] font-black text-indigo-200 bg-white/10 px-2 py-1 rounded-lg uppercase tracking-widest">Total Valuation</span>
                    </div>
                    <h3 className="text-3xl font-black">Rs. {stats.totalPotential?.toLocaleString()}</h3>
                    <p className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest mt-1">Gross Enrollment Fee</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-slate-100 text-indigo-600 shadow-sm">
                            <FileText className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-black text-slate-800 uppercase tracking-tight">Payment Directory</h3>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.3em]">Installment & Fee Records</p>
                        </div>
                    </div>
                    
                    <div className="relative max-w-md w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Search by Name, Roll No or CNIC..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full h-12 pl-12 pr-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all shadow-sm"
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Student Detail</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Installments</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Total Fee</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Paid</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Outstanding</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="px-8 py-20 text-center animate-pulse text-slate-400 uppercase font-black text-xs tracking-widest">Compiling Ledger...</td>
                                </tr>
                            ) : filteredStudents.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-8 py-20 text-center text-slate-400 italic font-medium">No records matching your search.</td>
                                </tr>
                            ) : (
                                filteredStudents.map(student => {
                                    const finalPayable = (student.totalFee || 0) - (student.discountAmount || 0);
                                    const remaining = finalPayable - (student.paidAmount || 0);
                                    const progress = finalPayable > 0 ? (student.paidAmount / finalPayable) * 100 : 0;
                                    
                                    return (
                                        <tr key={student._id} className="hover:bg-slate-50/30 transition-all group">
                                            <td className="px-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-xs uppercase border-2 border-white shadow-sm shrink-0">
                                                        {student.studentName?.charAt(0)}
                                                    </div>
                                                    <div className="overflow-hidden">
                                                        <p className="font-bold text-slate-800 text-sm truncate">{student.studentName}</p>
                                                        <div className="flex flex-wrap items-center gap-2 mt-0.5">
                                                            <span className="text-[8px] font-black text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded uppercase tracking-wider border border-indigo-100">
                                                                {student.courseId?.title || student.courseSelection || 'No Course'}
                                                            </span>
                                                            <span className="text-[8px] font-black text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded uppercase tracking-wider border border-slate-200">
                                                                {student.batchId?.batchName || student.batchName || 'No Batch'}
                                                            </span>
                                                        </div>
                                                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest mt-1 opacity-60">Roll: {student.rollNumber || 'TBD'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                               <div className="flex items-center gap-1.5">
                                                   <span className="text-xs font-black text-slate-700">{student.installments?.length || 0} Paid</span>
                                                   <button 
                                                        onClick={() => setSelectedStudent(student)}
                                                        className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                                                   >
                                                       <History className="w-3.5 h-3.5" />
                                                   </button>
                                               </div>
                                            </td>
                                            <td className="px-8 py-6 font-bold text-slate-500 text-sm">Rs. {student.totalFee?.toLocaleString()}</td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col gap-1.5 min-w-[120px]">
                                                    <span className="text-sm font-black text-emerald-600">Rs. {student.paidAmount?.toLocaleString()}</span>
                                                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                        <div 
                                                            className="h-full bg-emerald-500 transition-all duration-500" 
                                                            style={{ width: `${Math.min(progress, 100)}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6 font-black text-rose-500 text-sm">
                                                {remaining <= 0 ? (
                                                    <div className="flex items-center gap-1.5 text-emerald-600">
                                                        <CheckCircle2 className="w-4 h-4" />
                                                        <span className="text-[10px] uppercase tracking-widest">Fully Paid</span>
                                                    </div>
                                                ) : (
                                                    <div className="flex flex-col">
                                                        <span>Rs. {remaining.toLocaleString()}</span>
                                                        {student.discountAmount > 0 && (
                                                            <span className="text-[8px] text-blue-500 font-bold">DISC: Rs. {student.discountAmount.toLocaleString()}</span>
                                                        )}
                                                    </div>
                                                )}
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <Button 
                                                    onClick={() => {
                                                        setSelectedStudent(student);
                                                        setFeeAdjustment({
                                                            totalFee: student.totalFee,
                                                            discountAmount: student.discountAmount
                                                        });
                                                    }}
                                                    className="px-4 py-2 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-indigo-700 shadow-md shadow-indigo-200"
                                                >
                                                    Manage Fee
                                                </Button>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Payment Modal */}
            <AnimatePresence>
                {selectedStudent && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedStudent(null)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="relative w-full max-w-2xl bg-white rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row"
                        >
                            {/* Left: History */}
                            <div className="w-full md:w-[40%] bg-slate-50 p-8 border-r border-slate-100 border-dashed">
                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                    <History className="w-4 h-4 text-indigo-600" /> Transaction Logs
                                </h4>
                                <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                    {selectedStudent.installments?.length === 0 ? (
                                        <div className="p-8 text-center text-slate-400 italic text-xs">No payments found.</div>
                                    ) : (
                                        selectedStudent.installments.map((inst, i) => (
                                            <div key={i} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                                                <div className="absolute left-0 top-0 bottom-0 w-1 bg-emerald-500"></div>
                                                <div className="flex justify-between items-start mb-1">
                                                    <span className="text-sm font-black text-slate-800">Rs. {inst.amount.toLocaleString()}</span>
                                                    <span className="text-[8px] font-bold text-slate-400">{inst.date}</span>
                                                </div>
                                                <p className="text-[9px] text-slate-500 font-medium line-clamp-1 italic">{inst.note || 'Regular installment'}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                                <div className="mt-8 pt-8 border-t border-slate-200">
                                    <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-2 uppercase tracking-widest">
                                        <span>Base Course Fee</span>
                                        <span>Rs. {selectedStudent.totalFee?.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-bold text-rose-400 mb-2 uppercase tracking-widest">
                                        <span>Scholarship/Discount</span>
                                        <span>- Rs. {selectedStudent.discountAmount?.toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-xs font-black text-emerald-600 uppercase tracking-widest pt-2 border-t border-slate-100 mt-2">
                                        <span>Final Payable</span>
                                        <span>Rs. {((selectedStudent.totalFee || 0) - (selectedStudent.discountAmount || 0)).toLocaleString()}</span>
                                    </div>
                                    <div className="flex justify-between text-[10px] font-bold text-indigo-400 mt-4 uppercase tracking-widest">
                                        <span>Paid To Date</span>
                                        <span>Rs. {selectedStudent.paidAmount?.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Add Form */}
                            <div className="flex-1 p-10 max-h-[90vh] overflow-y-auto">
                                <div className="flex items-center justify-between mb-8">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shadow-sm border border-indigo-100/50">
                                            <History className="w-7 h-7" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-black text-slate-800 tracking-tight uppercase">Ledger Update</h3>
                                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">{selectedStudent.studentName}</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setSelectedStudent(null)} className="p-2 hover:bg-slate-50 rounded-full text-slate-400">&times;</button>
                                </div>

                                <div className="space-y-10">
                                    {/* FEE ADJUSTMENT SECTION */}
                                    <div className="p-6 bg-slate-50/50 rounded-3xl border border-slate-100">
                                        <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                            <Plus className="w-4 h-4" /> Fee Adjustment
                                        </h4>
                                        <div className="grid grid-cols-2 gap-4 mb-4">
                                            <div className="space-y-1.5">
                                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Update Base Fee</label>
                                                <input 
                                                    type="number" 
                                                    className="w-full h-10 px-4 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none"
                                                    value={feeAdjustment.totalFee}
                                                    onChange={e => setFeeAdjustment({...feeAdjustment, totalFee: e.target.value})}
                                                    placeholder={selectedStudent.totalFee}
                                                />
                                            </div>
                                            <div className="space-y-1.5">
                                                <label className="text-[9px] font-black text-slate-400 uppercase tracking-widest ml-1">Add Discount</label>
                                                <input 
                                                    type="number" 
                                                    className="w-full h-10 px-4 bg-white border border-slate-200 rounded-xl text-xs font-bold outline-none"
                                                    value={feeAdjustment.discountAmount}
                                                    onChange={e => setFeeAdjustment({...feeAdjustment, discountAmount: e.target.value})}
                                                    placeholder={selectedStudent.discountAmount}
                                                />
                                            </div>
                                        </div>
                                        <Button 
                                            onClick={handleUpdateFee}
                                            className="w-full h-10 bg-white border border-slate-200 text-indigo-600 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-indigo-50"
                                        >
                                            Apply Adjustments
                                        </Button>
                                    </div>

                                    {/* PAYMENT LOG SECTION */}
                                    <form onSubmit={handleAddPayment} className="space-y-6">
                                        <h4 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                                            <Coins className="w-4 h-4" /> Log New Payment
                                        </h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Installment Amount (Rs.)</label>
                                                <Input 
                                                    type="number"
                                                    placeholder="0.00"
                                                    value={paymentForm.amount}
                                                    onChange={e => setPaymentForm({...paymentForm, amount: e.target.value})}
                                                    required
                                                />
                                            </div>
                                            
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Payment Date</label>
                                                <Input 
                                                    type="date"
                                                    value={paymentForm.date}
                                                    onChange={e => setPaymentForm({...paymentForm, date: e.target.value})}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Transaction Note</label>
                                            <textarea 
                                                className="w-full min-h-[60px] p-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-medium focus:ring-4 focus:ring-indigo-600/5 focus:border-indigo-600 outline-none transition-all"
                                                placeholder="Transaction details..."
                                                value={paymentForm.note}
                                                onChange={e => setPaymentForm({...paymentForm, note: e.target.value})}
                                            ></textarea>
                                        </div>

                                        <button 
                                            type="submit"
                                            className="w-full h-14 bg-slate-950 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-600 transition-all shadow-xl shadow-slate-200"
                                        >
                                            Confirm Receipt
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
};

export default FeeLedger;
