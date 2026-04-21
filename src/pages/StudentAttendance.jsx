import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { CalendarCheck, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import api from '../utils/api';

const StudentAttendance = () => {
    const [attendanceData, setAttendanceData] = useState([]);
    const [loading, setLoading] = useState(true);

    const studentId = localStorage.getItem('studentId');
    const batchId = localStorage.getItem('batchId');

    useEffect(() => {
        if (studentId && batchId) {
            fetchData();
        } else {
            setLoading(false);
        }
    }, [studentId, batchId]);

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/attendance/${batchId}`);
            
            // Filter records for this specific student
            const studentRecords = response.data.map(record => {
                const myRecord = record.records.find(r => (r.studentId?._id || r.studentId) === studentId);
                if (myRecord) {
                    return {
                        classNumber: record.classNumber,
                        date: record.date,
                        status: myRecord.status
                    };
                }
                return null;
            }).filter(Boolean); // Remote nulls (classes where student wasn't marked)

            setAttendanceData(studentRecords.sort((a, b) => b.classNumber - a.classNumber));
        } catch (error) {
            console.error('Error fetching attendance:', error);
        } finally {
            setLoading(false);
        }
    };


    const getStatusStyles = (status) => {
        switch (status) {
            case 'Present':
                return 'bg-green-50 text-green-700 border-green-200';
            case 'Absent':
                return 'bg-red-50 text-red-700 border-red-200';
            case 'Late':
                return 'bg-amber-50 text-amber-700 border-amber-200';
            default:
                return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Present':
                return <CheckCircle className="w-4 h-4" />;
            case 'Absent':
                return <AlertCircle className="w-4 h-4" />;
            case 'Late':
                return <Clock className="w-4 h-4" />;
            default:
                return null;
        }
    };

    // Calculate stats
    const totalClasses = attendanceData.length;
    const presentCount = attendanceData.filter(a => a.status === 'Present' || a.status === 'Late').length;
    const attendancePercentage = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 overflow-x-hidden">
                <main className="p-8">
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900">My Attendance</h1>
                        <p className="text-gray-500 mt-2">View your class attendance records.</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">Total Classes</p>
                                <h3 className="text-3xl font-bold text-gray-900">{totalClasses}</h3>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
                                <CalendarCheck className="w-6 h-6 text-blue-600" />
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">Present</p>
                                <h3 className="text-3xl font-bold text-gray-900">{presentCount}</h3>
                            </div>
                            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-gray-500 mb-1">Attendance Rate</p>
                                <h3 className="text-3xl font-bold text-gray-900">{attendancePercentage}%</h3>
                            </div>
                            <div className="w-full max-w-[60px] h-2 bg-gray-100 rounded-full overflow-hidden absolute bottom-6 right-6">
                                <div
                                    className={`h-full rounded-full ${attendancePercentage >= 80 ? 'bg-green-500' : attendancePercentage >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                                    style={{ width: `${attendancePercentage}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">Class</th>
                                        <th className="px-6 py-4">Date</th>
                                        <th className="px-6 py-4 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {loading ? (
                                        <tr>
                                            <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                                                Loading attendance...
                                            </td>
                                        </tr>
                                    ) : attendanceData.length === 0 ? (
                                        <tr>
                                            <td colSpan="3" className="px-6 py-10 text-center text-gray-500">
                                                No attendance records found.
                                            </td>
                                        </tr>
                                    ) : (
                                        attendanceData.map((record, index) => (
                                            <tr key={index} className="hover:bg-purple-50/30 transition-colors">
                                                <td className="px-6 py-4 font-medium text-gray-800">
                                                    Class {record.classNumber}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-600">
                                                    {new Date(record.date).toLocaleDateString(undefined, {
                                                        weekday: 'long',
                                                        year: 'numeric',
                                                        month: 'long',
                                                        day: 'numeric'
                                                    })}
                                                </td>
                                                <td className="px-6 py-4 text-right">
                                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border ${getStatusStyles(record.status)}`}>
                                                        {getStatusIcon(record.status)}
                                                        {record.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default StudentAttendance;
