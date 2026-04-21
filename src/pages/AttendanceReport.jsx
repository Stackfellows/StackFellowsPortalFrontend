import React, { useState, useEffect, useRef } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Download, Layers, ShieldCheck, FileText } from 'lucide-react';
import Button from '../components/Button';
import { cn } from '../utils/cn';
import api from '../utils/api';

const AttendanceReport = () => {
    const [batches, setBatches] = useState([]);
    const [selectedBatchId, setSelectedBatchId] = useState('');
    const [reportData, setReportData] = useState(null);
    const [studentStats, setStudentStats] = useState([]);
    const [loading, setLoading] = useState(true);
    const reportRef = useRef();

    useEffect(() => {
        fetchBatches();
    }, []);

    const fetchBatches = async () => {
        try {
            setLoading(true);
            const response = await api.get('/batches');
            setBatches(response.data);
            if (response.data.length > 0) {
                // optional auto-select
            }
        } catch (error) {
            console.error('Error fetching batches:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (selectedBatchId) {
            fetchReport(selectedBatchId);
        } else {
            setReportData(null);
            setStudentStats([]);
        }
    }, [selectedBatchId]);

    const fetchReport = async (batchId) => {
        try {
            setLoading(true);
            const response = await api.get(`/attendance/${batchId}/report`);
            const data = response.data;
            setReportData(data);

            const stats = data.students.map(s => {
                let present = 0;
                let absent = 0;
                let late = 0;

                const totalMarkedClasses = data.records.length;

                data.records.forEach(classRecord => {
                    const strId = s._id.toString();
                    const studentRecord = classRecord.records.find(r =>
                        (r.studentId?._id && r.studentId._id.toString() === strId) ||
                        (r.studentId && r.studentId.toString() === strId)
                    );

                    if (studentRecord) {
                        if (studentRecord.status === 'Present') present++;
                        if (studentRecord.status === 'Absent') absent++;
                        if (studentRecord.status === 'Late') late++;
                    } else {
                        // If unmarked but class happened, treat as absent
                        absent++;
                    }
                });

                const percentage = totalMarkedClasses ? Math.round(((present + late) / totalMarkedClasses) * 100) : 0;

                return {
                    ...s,
                    present,
                    absent,
                    late,
                    totalMarkedClasses,
                    percentage
                };
            });

            setStudentStats(stats);
        } catch (error) {
            console.error('Error fetching report:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleExportPDF = async () => {
        if (!reportData) return;
        try {
            const { default: jsPDF } = await import('jspdf');
            const { default: html2canvas } = await import('html2canvas');

            // To ensure good quality, wait for fonts etc if needed
            const canvas = await html2canvas(reportRef.current, { scale: 2, backgroundColor: '#ffffff', useCORS: true });
            const imgData = canvas.toDataURL('image/png');

            const pdf = new jsPDF('p', 'mm', 'a4');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
            pdf.save(`Attendance_Report_${reportData.batch.batchName}.pdf`);
        } catch (err) {
            alert('PDF error: ' + err.message);
        }
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <AdminLayout title="Attendance Reports">
            <div className="space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4 print:hidden">
                    <div className="flex items-center gap-2 text-gray-500">
                        <Layers className="w-5 h-5 text-[#6b21a8]" />
                        <select
                            className="bg-gray-50 border border-gray-200 text-gray-800 text-sm font-medium rounded-xl focus:ring-[#6b21a8] focus:border-[#6b21a8] block w-full p-2.5 outline-none"
                            value={selectedBatchId}
                            onChange={(e) => setSelectedBatchId(e.target.value)}
                        >
                            <option value="">-- Select a Batch --</option>
                            {batches.map(b => (
                                <option key={b._id} value={b._id}>{b.batchName} ({b.courseName})</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex gap-3">
                        <Button variant="secondary" onClick={handlePrint} disabled={!reportData} className="h-10 flex items-center gap-2">
                            <FileText className="w-4 h-4" /> Print
                        </Button>
                        <Button onClick={handleExportPDF} disabled={!reportData} className="h-10 flex items-center gap-2 bg-[#6b21a8] hover:bg-[#581c87] text-white">
                            <Download className="w-4 h-4" /> Export PDF
                        </Button>
                    </div>
                </div>

                {reportData && (
                    <div ref={reportRef} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 print:shadow-none print:border-none">
                        {/* Report Header */}
                        <div className="border-b border-gray-200 pb-6 mb-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-semibold text-[#6b21a8] tracking-tight">Stack Fellows</h1>
                                    <p className="text-gray-500 font-medium mt-1">Official Attendance Report</p>
                                </div>
                                <div className="text-right">
                                    <h2 className="text-xl font-medium text-gray-800">{reportData.batch.batchName}</h2>
                                    <p className="text-gray-500 font-medium">{reportData.batch.courseId?.title || reportData.batch.courseName}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 bg-gray-50 p-4 rounded-xl border border-gray-100">
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-medium tracking-wider">Start Date</p>
                                    <p className="text-sm font-medium text-gray-800 mt-1">{reportData.batch.startDate}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-medium tracking-wider">Schedule</p>
                                    <p className="text-sm font-medium text-gray-800 mt-1">{reportData.batch.schedule}</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-medium tracking-wider">Total Marked</p>
                                    <p className="text-sm font-medium text-gray-800 mt-1">{reportData.records.length} / {reportData.batch.numberOfClasses} Classes</p>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 uppercase font-medium tracking-wider">Total Students</p>
                                    <p className="text-sm font-medium text-gray-800 mt-1">{reportData.totalStudents}</p>
                                </div>
                            </div>
                        </div>

                        {/* Student Attendance Table */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-[#6b21a8] text-white text-xs uppercase tracking-wider">
                                        <th className="px-4 py-3 rounded-tl-lg font-medium">Roll Number</th>
                                        <th className="px-4 py-3 font-medium">Student Name</th>
                                        <th className="px-4 py-3 text-center font-medium">Total</th>
                                        <th className="px-4 py-3 text-center font-medium">Present</th>
                                        <th className="px-4 py-3 text-center font-medium">Late</th>
                                        <th className="px-4 py-3 text-center font-medium">Absent</th>
                                        <th className="px-4 py-3 text-center rounded-tr-lg font-medium">% Rate</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {studentStats.length === 0 ? (
                                        <tr>
                                            <td colSpan="7" className="px-4 py-8 text-center text-gray-500">
                                                No students enrolled in this batch.
                                            </td>
                                        </tr>
                                    ) : (
                                        studentStats.map((student, idx) => (
                                            <tr key={student._id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}>
                                                <td className="px-4 py-3">
                                                    <span className="font-mono text-sm font-medium text-[#6b21a8]">{student.rollNumber || 'N/A'}</span>
                                                </td>
                                                <td className="px-4 py-3 font-medium text-gray-800">
                                                    {student.studentName}
                                                </td>
                                                <td className="px-4 py-3 text-center text-gray-600 font-medium">
                                                    {student.totalMarkedClasses}
                                                </td>
                                                <td className="px-4 py-3 text-center font-medium text-[#6b21a8]">
                                                    {student.present}
                                                </td>
                                                <td className="px-4 py-3 text-center font-medium text-amber-500">
                                                    {student.late}
                                                </td>
                                                <td className="px-4 py-3 text-center font-medium text-red-500">
                                                    {student.absent}
                                                </td>
                                                <td className="px-4 py-3 text-center">
                                                    <span className={cn(
                                                        "text-xs font-semibold uppercase tracking-widest px-2 py-1 rounded-sm",
                                                        student.percentage >= 75 ? "bg-purple-100 text-[#6b21a8]" :
                                                            student.percentage >= 50 ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                                                    )}>
                                                        {student.percentage}%
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Footer / Signatures Area */}
                        <div className="mt-16 pt-8 border-t border-gray-200 grid grid-cols-2 gap-8 text-center print:mt-32">
                            <div>
                                <div className="mx-auto w-48 border-b-2 border-gray-300 pb-2 mb-2"></div>
                                <p className="text-sm font-medium text-gray-700">Course Instructor</p>
                                <p className="text-xs text-gray-500">Signature & Date</p>
                            </div>
                            <div>
                                <div className="mx-auto w-48 border-b-2 border-gray-300 pb-2 mb-2"></div>
                                <p className="text-sm font-medium text-gray-700">Admin Staff</p>
                                <p className="text-xs text-gray-500">Signature & Date</p>
                            </div>
                        </div>
                    </div>
                )}

                {!reportData && !loading && (
                    <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 text-center">
                        <ShieldCheck className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                        <h3 className="text-xl font-medium text-gray-400">Select a Batch</h3>
                        <p className="text-sm text-gray-400 mt-2">Choose a batch from the dropdown above to view the detailed attendance report.</p>
                    </div>
                )}
            </div>
        </AdminLayout>
    );
};

export default AttendanceReport;
