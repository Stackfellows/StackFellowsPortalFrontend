import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import {
    User, Phone, Award, BookOpen, Calendar, Hash,
    CheckCircle, Clock, GraduationCap, Mail, Shield, Layers, AlertCircle
} from 'lucide-react';
import api from '../utils/api';
import { motion } from 'framer-motion';

const InfoRow = ({ icon: Icon, label, value }) => (
    value ? (
        <div className="flex items-center gap-4 py-3 border-b border-gray-50 last:border-0">
            <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center flex-shrink-0">
                <Icon className="w-4 h-4 text-purple-600" />
            </div>
            <div>
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</p>
                <p className="text-sm font-semibold text-gray-800 mt-0.5">{value}</p>
            </div>
        </div>
    ) : null
);

const StatCard = ({ label, value, sub, color = 'purple' }) => {
    const colors = {
        purple: 'from-purple-600 to-indigo-600',
        green: 'from-green-500 to-emerald-600',
        amber: 'from-amber-400 to-orange-500',
    };
    return (
        <div className={`bg-gradient-to-br ${colors[color]} p-5 rounded-2xl text-white shadow-lg`}>
            <p className="text-white/70 text-xs font-medium uppercase tracking-wider">{label}</p>
            <p className="text-3xl font-bold mt-2">{value}</p>
            {sub && <p className="text-white/60 text-xs mt-1">{sub}</p>}
        </div>
    );
};

const StudentProfile = () => {
    const [student, setStudent] = useState(null);
    const [attendanceData, setAttendanceData] = useState([]);
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);

    const studentId = localStorage.getItem('studentId');
    const batchId = localStorage.getItem('batchId');

    const fetchData = async () => {
        try {
            setLoading(true);
            const [sRes, subRes] = await Promise.all([
                api.get(`/students/${studentId}`),
                api.get(`/submissions?studentId=${studentId}`)
            ]);
            setStudent(sRes.data);
            setAttendanceData(sRes.data.attendance?.map(a => a.status) || []);
            setSubmissions(subRes.data);
        } catch (error) {
            console.error('Error fetching profile data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!studentId || studentId === 'null' || studentId === 'undefined') {
            setLoading(false);
            return;
        }
        fetchData();
    }, []);


    const presentCount = attendanceData.filter(s => s === 'Present' || s === 'Late').length;
    const totalClasses = attendanceData.length;
    const attendanceRate = totalClasses > 0 ? Math.round((presentCount / totalClasses) * 100) : 0;

    const getInitials = (name = '') => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);

    if (loading) {
        return (
            <div className="flex bg-gray-50 min-h-screen">
                <Sidebar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-gray-400 flex items-center gap-2">
                        <Clock className="w-5 h-5 animate-spin" /> Loading profile...
                    </div>
                </div>
            </div>
        );
    }

    if (!studentId || studentId === 'null' || studentId === 'undefined') {
        return (
            <div className="flex bg-gray-50 min-h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-500">
                    <AlertCircle className="w-12 h-12 text-amber-500 mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Not Logged In Correctly</h3>
                    <p className="mb-6">We couldn't identify you. Please try logging out and logging back in.</p>
                    <button 
                        onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
                        className="bg-purple-600 text-white px-6 py-2 rounded-xl hover:bg-purple-700 transition-colors"
                    >
                        Go to Login
                    </button>
                </div>
            </div>
        );
    }

    if (!student) {
        return (
            <div className="flex bg-gray-50 min-h-screen">
                <Sidebar />
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-gray-500">
                    <User className="w-12 h-12 text-gray-300 mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Profile Not Found</h3>
                    <p className="mb-6">We couldn't load your profile data from the server. Your account might be pending activation.</p>
                    <button 
                        onClick={fetchData}
                        className="bg-gray-200 text-gray-700 px-6 py-2 rounded-xl hover:bg-gray-300 transition-colors"
                    >
                        Try Refreshing
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex bg-gray-50 min-h-screen">
            <Sidebar />
            <div className="flex-1 overflow-x-hidden">
                <main className="p-8 max-w-5xl">

                    {/* Header Banner */}
                    <motion.div
                        initial={{ opacity: 0, y: -16 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative bg-gradient-to-r from-purple-700 via-purple-600 to-pink-500 rounded-3xl p-8 mb-8 overflow-hidden shadow-xl"
                    >
                        <div className="absolute inset-0 opacity-10"
                            style={{ backgroundImage: 'radial-gradient(circle at 80% 50%, white 0%, transparent 60%)' }} />

                        <div className="relative flex flex-col md:flex-row items-center md:items-center gap-6 text-center md:text-left">
                            {/* Avatar */}
                            <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-white/20 backdrop-blur-sm border-4 border-white/30 flex items-center justify-center text-white text-3xl font-bold shadow-2xl flex-shrink-0 overflow-hidden transition-transform hover:scale-105 duration-300">
                                {student.picture
                                    ? <img src={student.picture} alt="" className="w-full h-full object-cover object-top" />
                                    : getInitials(student.studentName)
                                }
                            </div>

                            {/* Identity */}
                            <div className="flex-1">
                                <h1 className="text-2xl font-bold text-white">{student.studentName}</h1>
                                <p className="text-purple-200 mt-1 text-sm">{student.courseId?.title || student.courseSelection || 'Course'}</p>
                                <div className="flex flex-wrap gap-3 mt-3">
                                    {student.rollNumber && (
                                        <span className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/20">
                                            <Hash className="w-3 h-3" /> {student.rollNumber}
                                        </span>
                                    )}
                                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border ${student.enrollmentStatus === 'Enrolled' ? 'bg-green-400/20 text-green-200 border-green-300/20' : 'bg-amber-400/20 text-amber-200 border-amber-300/20'}`}>
                                        <CheckCircle className="w-3 h-3" />
                                        {student.enrollmentStatus || 'Pending'}
                                    </span>
                                    {student.batchId?.batchName && (
                                        <span className="inline-flex items-center gap-1.5 bg-white/15 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/20">
                                            <Layers className="w-3 h-3" /> {student.batchId.batchName}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
                        <StatCard
                            label="Attendance Rate"
                            value={`${attendanceRate}%`}
                            sub={`${presentCount} of ${totalClasses} classes`}
                            color={attendanceRate >= 75 ? 'green' : 'amber'}
                        />
                        <StatCard
                            label="Assignments Submitted"
                            value={submissions.length}
                            sub="Total submissions"
                            color="purple"
                        />
                        <StatCard
                            label="Classes Attended"
                            value={`${presentCount}/${totalClasses}`}
                            sub="Present / Total"
                            color="green"
                        />
                    </div>

                    {/* Info Panels */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Personal Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                        >
                            <div className="flex items-center gap-3 p-5 border-b border-gray-100">
                                <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center">
                                    <User className="w-4 h-4 text-purple-600" />
                                </div>
                                <h2 className="font-semibold text-gray-800">Personal Information</h2>
                            </div>
                            <div className="p-5 space-y-0">
                                <InfoRow icon={User} label="Full Name" value={student.studentName} />
                                <InfoRow icon={User} label="Father's Name" value={student.fatherName} />
                                <InfoRow icon={Phone} label="Phone" value={student.phoneNumber} />
                                <InfoRow icon={Mail} label="Email" value={student.email} />
                                <InfoRow icon={Shield} label="CNIC (User ID)" value={student.cnic} />
                                <InfoRow icon={Calendar} label="Date of Birth" value={student.dob ? new Date(student.dob).toLocaleDateString() : null} />
                                <InfoRow icon={GraduationCap} label="Qualification" value={student.qualification} />
                            </div>
                        </motion.div>

                        {/* Academic Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                        >
                            <div className="flex items-center gap-3 p-5 border-b border-gray-100">
                                <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                                    <BookOpen className="w-4 h-4 text-indigo-600" />
                                </div>
                                <h2 className="font-semibold text-gray-800">Academic Details</h2>
                            </div>
                            <div className="p-5 space-y-0">
                                <InfoRow icon={BookOpen} label="Course" value={student.courseId?.title || student.courseSelection} />
                                <InfoRow icon={Layers} label="Batch" value={student.batchId?.batchName} />
                                <InfoRow icon={Hash} label="Roll Number" value={student.rollNumber} />
                                <InfoRow icon={Award} label="Enrollment Status" value={student.enrollmentStatus} />
                                <InfoRow icon={Calendar} label="Admission Date" value={student.admissionDate} />
                                <InfoRow icon={Calendar} label="Batch Start" value={student.batchId?.startDate} />
                                <InfoRow icon={Calendar} label="Batch End" value={student.batchId?.endDate} />
                            </div>
                        </motion.div>

                    </div>
                </main>
            </div>
        </div>
    );
};

export default StudentProfile;
