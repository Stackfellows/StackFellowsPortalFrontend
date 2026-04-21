import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Check, X, Clock, Calendar as CalendarIcon, Save, Layers, BookOpen } from 'lucide-react';
import Button from '../components/Button';
import { cn } from '../utils/cn';
import api from '../utils/api';

const Attendance = () => {
    const [batches, setBatches] = useState([]);
    const [selectedBatchId, setSelectedBatchId] = useState('');
    const [selectedBatch, setSelectedBatch] = useState(null);
    const [classNumber, setClassNumber] = useState(1);
    const [students, setStudents] = useState([]);
    const [attendance, setAttendance] = useState({});
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBatches();
    }, []);

    const fetchBatches = async () => {
        try {
            setLoading(true);
            const response = await api.get('/batches');
            setBatches(response.data);
        } catch (error) {
            console.error('Error fetching batches:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!selectedBatchId) {
            setStudents([]);
            setSelectedBatch(null);
            return;
        }

        const batch = batches.find(b => b._id === selectedBatchId);
        setSelectedBatch(batch);
        setClassNumber(1);
        fetchStudentsAndAttendance(selectedBatchId, 1);
    }, [selectedBatchId, batches]);

    useEffect(() => {
        if (selectedBatchId) {
            fetchStudentsAndAttendance(selectedBatchId, classNumber);
        }
    }, [classNumber]);

    const fetchStudentsAndAttendance = async (batchId, cNum) => {
        try {
            setLoading(true);
            const sRes = await api.get('/students');
            const batchStudents = sRes.data.filter(s => s.batchId?._id === batchId || s.batchId === batchId);
            setStudents(batchStudents);

            const attRes = await api.get(`/attendance/${batchId}`);
            const classRecord = attRes.data.find(r => r.classNumber === Number(cNum));

            const initial = {};
            if (classRecord) {
                setDate(classRecord.date);
                classRecord.records.forEach(r => {
                    initial[r.studentId?._id || r.studentId] = r.status;
                });
                batchStudents.forEach(s => {
                    if (!initial[s._id]) initial[s._id] = 'Present';
                });
            } else {
                setDate(new Date().toISOString().split('T')[0]);
                batchStudents.forEach(s => initial[s._id] = 'Present');
            }
            setAttendance(initial);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        if (!selectedBatchId) return alert("Select a batch first.");

        try {
            const recordsArray = Object.keys(attendance).map(studentId => ({
                studentId,
                status: attendance[studentId]
            }));

            await api.post('/attendance', {
                batchId: selectedBatchId,
                classNumber: Number(classNumber),
                date,
                records: recordsArray
            });
            alert('Attendance saved successfully');
        } catch (error) {
            alert(error.response?.data?.message || 'Error saving attendance');
        }
    };

    const presentCount = Object.values(attendance).filter(v => v === 'Present').length;
    const absentCount = Object.values(attendance).filter(v => v === 'Absent').length;
    const lateCount = Object.values(attendance).filter(v => v === 'Late').length;

    return (
        <AdminLayout title="Attendance Management">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-4">
                            <div className="flex items-center gap-2 text-gray-500">
                                <Layers className="w-4 h-4" />
                                <select
                                    className="text-sm font-medium border-none focus:ring-0 cursor-pointer text-[#6b21a8] outline-none"
                                    value={selectedBatchId}
                                    onChange={(e) => setSelectedBatchId(e.target.value)}
                                >
                                    <option value="">-- Select Batch --</option>
                                    {batches.map(b => (
                                        <option key={b._id} value={b._id}>{b.batchName} ({b.courseName})</option>
                                    ))}
                                </select>
                            </div>
                            <div className="h-6 w-px bg-gray-200 hidden md:block" />
                            <div className="flex items-center gap-2 text-gray-500">
                                <BookOpen className="w-4 h-4" />
                                <select
                                    className="text-sm font-medium border-none focus:ring-0 cursor-pointer outline-none"
                                    value={classNumber}
                                    onChange={(e) => setClassNumber(e.target.value)}
                                    disabled={!selectedBatch}
                                >
                                    {selectedBatch && Array.from({ length: selectedBatch.numberOfClasses }, (_, i) => i + 1).map(num => (
                                        <option key={num} value={num}>Class {num}</option>
                                    ))}
                                    {!selectedBatch && <option>Select Batch First</option>}
                                </select>
                            </div>
                            <div className="h-6 w-px bg-gray-200 hidden md:block" />
                            <div className="flex items-center gap-2 text-gray-500">
                                <CalendarIcon className="w-4 h-4" />
                                <input
                                    type="date"
                                    value={date}
                                    onChange={(e) => setDate(e.target.value)}
                                    className="text-sm font-medium border-none focus:ring-0 cursor-pointer outline-none"
                                />
                            </div>
                        </div>
                        <Button onClick={handleSave} className="h-9 flex items-center gap-2 bg-[#6b21a8] hover:bg-[#581c87] text-white" disabled={!selectedBatchId || loading}>
                            <Save className="w-4 h-4" /> Save Attendance
                        </Button>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                                <tr>
                                    <th className="px-6 py-4">Student</th>
                                    <th className="px-6 py-4">Roll No</th>
                                    <th className="px-6 py-4 text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {!selectedBatchId ? (
                                    <tr>
                                        <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                                            Please select a batch to mark attendance.
                                        </td>
                                    </tr>
                                ) : students.length === 0 ? (
                                    <tr>
                                        <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                                            No students found in this batch.
                                        </td>
                                    </tr>
                                ) : (
                                    students.map((student) => (
                                        <tr key={student._id} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-purple-50 border border-[#6b21a8]/20 flex items-center justify-center text-[#6b21a8] font-medium">
                                                        {student.picture ? (
                                                            <img src={student.picture} alt="" className="w-full h-full object-cover object-top rounded-full" />
                                                        ) : (
                                                            student.studentName.charAt(0)
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-800">{student.studentName}</p>
                                                        <p className="text-xs text-gray-500">{student.email}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-mono text-sm font-medium text-[#6b21a8]">{student.rollNumber || 'N/A'}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-4">
                                                    <button
                                                        onClick={() => setAttendance(prev => ({ ...prev, [student._id]: 'Present' }))}
                                                        className={cn(
                                                            "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                                                            attendance[student._id] === 'Present'
                                                                ? "bg-[#6b21a8] text-white shadow-md scale-110"
                                                                : "bg-gray-100 text-gray-400 hover:bg-purple-50"
                                                        )}
                                                        title="Present"
                                                    >
                                                        <Check className="w-5 h-5" />
                                                    </button>
                                                    <button
                                                        onClick={() => setAttendance(prev => ({ ...prev, [student._id]: 'Late' }))}
                                                        className={cn(
                                                            "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                                                            attendance[student._id] === 'Late'
                                                                ? "bg-amber-500 text-white shadow-md scale-110"
                                                                : "bg-gray-100 text-gray-400 hover:bg-amber-50"
                                                        )}
                                                        title="Late"
                                                    >
                                                        <Clock className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        onClick={() => setAttendance(prev => ({ ...prev, [student._id]: 'Absent' }))}
                                                        className={cn(
                                                            "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                                                            attendance[student._id] === 'Absent'
                                                                ? "bg-red-500 text-white shadow-md scale-110"
                                                                : "bg-gray-100 text-gray-400 hover:bg-red-50"
                                                        )}
                                                        title="Absent"
                                                    >
                                                        <X className="w-5 h-5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-linear-to-br from-[#6b21a8] to-[#581c87] p-6 rounded-2xl text-white shadow-lg">
                        <h3 className="text-lg font-medium mb-4">Class Summary</h3>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl border border-white/10">
                                <span className="text-sm font-medium">Present</span>
                                <span className="text-2xl font-medium">{presentCount}</span>
                            </div>
                            <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl border border-white/10">
                                <span className="text-sm font-medium">Late</span>
                                <span className="text-2xl font-medium">{lateCount}</span>
                            </div>
                            <div className="flex justify-between items-center bg-white/10 p-3 rounded-xl border border-white/10">
                                <span className="text-sm font-medium">Absent</span>
                                <span className="text-2xl font-medium">{absentCount}</span>
                            </div>
                        </div>
                        <p className="text-[10px] mt-6 opacity-70 italic text-center uppercase tracking-widest">
                            Attendance Rate: {students.length ? Math.round(((presentCount + lateCount) / students.length) * 100) : 0}%
                        </p>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default Attendance;
