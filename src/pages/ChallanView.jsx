import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, CheckCircle, Home, Printer, Loader2 } from 'lucide-react';
import Button from '../components/Button';
import api from '../utils/api';

const ChallanView = () => {
    const { state } = useLocation();
    const { id } = useParams();
    const navigate = useNavigate();
    const challanRef = useRef();

    const [challan, setChallan] = useState(state?.challan || null);
    const [loading, setLoading] = useState(!state?.challan);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchChallan = async () => {
            if (challan) return; // Already have data from state
            
            try {
                setLoading(true);
                const response = await api.get(`/challans/${id}`);
                setChallan(response.data);
            } catch (err) {
                console.error('Error fetching challan:', err);
                setError('Failed to load challan. Please check the link or contact support.');
            } finally {
                setLoading(false);
            }
        };

        fetchChallan();
    }, [id, challan]);

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-500">
                <Loader2 className="w-12 h-12 animate-spin text-[#6b21a8] mb-4" />
                <p className="font-medium">Loading your challan...</p>
            </div>
        );
    }

    if (error || !challan) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4 text-center">
                <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full">
                    <p className="text-red-500 font-medium mb-6">{error || 'Challan not found.'}</p>
                    <Button onClick={() => navigate('/')} className="w-full">Go Back Home</Button>
                </div>
            </div>
        );
    }

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadPDF = async () => {
        try {
            const { default: jsPDF } = await import('jspdf');
            const { default: html2canvas } = await import('html2canvas');

            const canvas = await html2canvas(challanRef.current, {
                scale: 2,
                backgroundColor: '#ffffff',
                useCORS: true
            });

            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Challan-${challan.challanNumber}.pdf`);
        } catch (err) {
            alert('PDF generation error: ' + err.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10 px-4">
            {/* Success Banner */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-3 bg-purple-50 border border-green-200 text-green-700 px-6 py-4 rounded-2xl mb-6 shadow-sm"
            >
                <CheckCircle className="w-6 h-6" />
                <p className="font-medium">Application submitted successfully! Download your payment challan below.</p>
            </motion.div>

            {/* Challan Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                ref={challanRef}
                className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden print:shadow-none"
            >
                {/* Header */}
                <div className="bg-[#6b21a8] text-white p-6 md:p-8">
                    <div className="flex justify-between items-start">
                        <div className="flex items-center gap-4">
                            <div className="bg-white p-2 rounded-xl w-14 h-14 flex items-center justify-center shadow-md">
                                <img 
                                    src="/stack-svg.png" 
                                    alt="Stack Fellows Logo" 
                                    className="w-full h-auto object-contain"
                                />
                            </div>
                            <div>
                                <h1 className="text-2xl font-semibold tracking-tight">STACK FELLOWS</h1>
                                <p className="text-white/80 text-sm mt-0.5 font-medium">Payment Challan</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-white/70 text-xs uppercase tracking-widest">Challan No.</p>
                            <p className="text-xl font-semibold font-mono">{challan.challanNumber}</p>
                        </div>
                    </div>
                </div>

                {/* Gold stripe */}
                <div className="h-2 bg-[#C9A227]"></div>

                {/* Content */}
                <div className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Student Name</p>
                                <p className="font-medium text-gray-800 mt-1">{challan.studentName}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Course</p>
                                <p className="font-medium text-gray-800 mt-1">{challan.courseName}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Batch</p>
                                <p className="font-medium text-gray-800 mt-1">{challan.batchName || 'N/A'}</p>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Issue Date</p>
                                <p className="font-medium text-gray-800 mt-1">{challan.issueDate}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Payment Deadline</p>
                                <p className="font-medium text-red-600 mt-1">{challan.paymentDeadline}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium">Status</p>
                                <span className="inline-block mt-1 px-3 py-1 bg-amber-100 text-amber-700 text-xs font-semibold uppercase rounded-full">
                                    {challan.status}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Fee Box */}
                    <div className="bg-gray-50 rounded-2xl p-6 flex flex-col md:flex-row justify-between items-start md:items-center border border-gray-200 gap-4 print:bg-gray-50">
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-widest font-medium">Total Amount Due</p>
                            <p className="text-4xl font-semibold text-[#6b21a8] mt-1 print:text-black">
                                Rs. {challan.fee?.toLocaleString()}
                            </p>
                        </div>
                        <div className="text-left md:text-right bg-white p-4 rounded-xl border border-gray-200 shadow-sm print:shadow-none w-full md:w-auto">
                            <p className="text-xs text-purple-600 print:text-gray-800 uppercase tracking-widest font-semibold mb-2">Payment Accounts</p>
                            <div className="space-y-1.5">
                                <p className="text-sm font-medium text-gray-800 flex justify-between gap-6"><span>UBL:</span> <span className="font-mono font-bold tracking-wider">1345308988323</span></p>
                            </div>
                        </div>
                    </div>

                    {/* Policy */}
                    <div className="border-t border-gray-200 pt-6 mt-6 text-sm text-gray-700 space-y-4 print:pt-4">
                        <h3 className="font-bold text-gray-900 border-b border-gray-200 pb-2 uppercase tracking-wide text-xs">Fee Policy – Development Courses</h3>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 print:grid-cols-2">
                            <div>
                                <p className="font-semibold text-gray-900 text-xs uppercase">Fee Submission Deadline</p>
                                <p className="text-xs mt-1 text-gray-600 leading-relaxed">All students must submit their course fee before or on the due date mentioned on the challan. Late submission may result in a late fee charge.</p>
                            </div>
                            
                            <div>
                                <p className="font-semibold text-gray-900 text-xs uppercase">Non-Refundable Policy</p>
                                <p className="text-xs mt-1 text-gray-600 leading-relaxed">Once the fee is submitted, it is strictly non-refundable and non-transferable under any circumstances.</p>
                            </div>
                            
                            <div>
                                <p className="font-semibold text-gray-900 text-xs uppercase">Attendance & Eligibility</p>
                                <p className="text-xs mt-1 text-gray-600 leading-relaxed">Students must maintain regular attendance as per course policy. Failure to meet attendance requirements may affect certification eligibility.</p>
                            </div>
                            
                            <div>
                                <p className="font-semibold text-gray-900 text-xs uppercase">Installment Commitment</p>
                                <p className="text-xs mt-1 text-gray-600 leading-relaxed">If fee is submitted in installments, students must ensure timely payment of each installment. Delay in installment payment may lead to temporary suspension from classes.</p>
                            </div>
                            
                            <div className="md:col-span-2 print:col-span-2">
                                <p className="font-semibold text-gray-900 text-xs uppercase">Course Continuation Policy</p>
                                <p className="text-xs mt-1 text-gray-600 leading-relaxed">Students who fail to pay their fee within the given time may not be allowed to attend classes or access course materials until dues are cleared.</p>
                            </div>
                        </div>
                    </div>

                    {/* Footer Note */}
                    <div className="text-xs font-semibold text-gray-500 text-center border-t border-gray-200 pt-4 mt-6 flex flex-col md:flex-row justify-between items-center gap-2">
                        <span>Careers: careers@stackfellows.com</span>
                        <span>Website: www.stackfellows.com</span>
                    </div>
                </div>
            </motion.div>

            {/* Actions */}
            <div className="flex gap-4 mt-6 print:hidden">
                <Button onClick={handleDownloadPDF} className="flex items-center gap-2">
                    <Download className="w-4 h-4" /> Download PDF
                </Button>
                <button
                    onClick={handlePrint}
                    className="flex items-center gap-2 px-5 py-2.5 border-2 border-gray-300 text-gray-600 rounded-xl font-medium hover:bg-gray-50 transition-all"
                >
                    <Printer className="w-4 h-4" /> Print
                </button>
                <button
                    onClick={() => navigate('/')}
                    className="flex items-center gap-2 px-5 py-2.5 text-gray-500 hover:text-gray-700 font-medium transition-all"
                >
                    <Home className="w-4 h-4" /> Home
                </button>
            </div>
        </div>
    );
};

export default ChallanView;
