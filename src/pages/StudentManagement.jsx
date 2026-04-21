import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { Search, Edit, Trash2, Filter, ChevronLeft, ChevronRight, User, GraduationCap, Plus, UserPlus } from 'lucide-react';
import Button from '../components/Button';
import Input from '../components/Input';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../utils/cn';
import api from '../utils/api';

const StudentManagement = () => {
    const [students, setStudents] = useState([]);
    const [batches, setBatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCourse, setFilterCourse] = useState('');
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('registered'); // 'registered' or 'certified'

    // Edit Form State
    const [editingId, setEditingId] = useState('');
    const [editStatus, setEditStatus] = useState('');
    const [editBatchId, setEditBatchId] = useState('');
    const [editCertificateId, setEditCertificateId] = useState('');
    const [editCompletionDate, setEditCompletionDate] = useState('');
    const [certificateFile, setCertificateFile] = useState(null);

    // Add Form State
    const [addForm, setAddForm] = useState({
        studentName: '',
        cnic: '',
        phoneNumber: '',
        batchId: ''
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [sRes, bRes] = await Promise.all([
                api.get('/students'),
                api.get('/batches')
            ]);
            setStudents(sRes.data);
            setBatches(bRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this record?')) {
            try {
                await api.delete(`/students/${id}`);
                setStudents(students.filter(s => s._id !== id));
            } catch (error) {
                alert('Error deleting student');
            }
        }
    };

    const openEditModal = (student) => {
        setEditingId(student._id);
        setEditStatus(student.enrollmentStatus || 'Pending');
        setEditBatchId(student.batchId?._id || student.batchId || '');
        setEditCertificateId(student.certificateId || '');
        setEditCompletionDate(student.completionDate || '');
        setIsEditModalOpen(true);
    };

    const generateId = (studentName) => {
        const prefix = "SF-CERT";
        const random = Math.floor(100000 + Math.random() * 900000);
        const namePart = studentName.substring(0, 3).toUpperCase();
        setEditCertificateId(`${prefix}-${namePart}-${random}`);
    };

    const handleUpdateStudent = async (e) => {
        e.preventDefault();
        try {
            const formData = new FormData();
            formData.append('enrollmentStatus', editStatus);
            if (editBatchId) formData.append('batchId', editBatchId);
            if (editCertificateId) formData.append('certificateId', editCertificateId);
            if (editCompletionDate) formData.append('completionDate', editCompletionDate);
            if (certificateFile) formData.append('certificateImage', certificateFile);

            await api.put(`/students/${editingId}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            alert('Student updated successfully');
            setIsEditModalOpen(false);
            setCertificateFile(null);
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error updating student');
        }
    };

    const handleAddStudent = async (e) => {
        e.preventDefault();
        try {
            const payload = { ...addForm };
            if (!payload.batchId) delete payload.batchId;

            await api.post('/students', payload);
            alert('Student created successfully');
            setIsAddModalOpen(false);
            setAddForm({ studentName: '', cnic: '', phoneNumber: '', batchId: '' });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Error creating student');
        }
    };

    const filteredStudents = students.filter(s => {
        const matchesSearch = s.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (s.cnic && s.cnic.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (s.rollNumber && s.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()));

        const courseName = s.courseId?.title || s.courseSelection || '';
        const matchesFilter = filterCourse === '' || courseName.includes(filterCourse);
        
        const isCertified = !!s.certificateId;
        const matchesTab = activeTab === 'certified' ? isCertified : !isCertified;

        return matchesSearch && matchesFilter && matchesTab;
    });

    return (
        <AdminLayout title="Manage Students">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative w-full md:w-96">
                        <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                        <Input
                            placeholder="Search by name, email, roll no..."
                            className="pl-10 h-9"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Filter className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
                            <select
                                className="pl-10 h-9 border border-gray-200 rounded-md text-sm focus:ring-2 focus:ring-[#6b21a8] focus:outline-none"
                                value={filterCourse}
                                onChange={(e) => setFilterCourse(e.target.value)}
                            >
                                <option value="">All Courses</option>
                                <option value="Web Development">Web Development</option>
                                <option value="App Development">App Development</option>
                                <option value="Design">Design</option>
                            </select>
                        </div>
                        <Button onClick={() => setIsAddModalOpen(true)} className="h-9 flex items-center gap-2 bg-[#6b21a8] hover:bg-[#581c87] text-white whitespace-nowrap">
                            <Plus className="w-4 h-4" /> Add Student
                        </Button>
                    </div>
                </div>

                {/* Tabs UI */}
                <div className="flex px-6 pt-2 bg-gray-50 border-b border-gray-100">
                    <button 
                        onClick={() => setActiveTab('registered')}
                        className={cn(
                            "px-6 py-3 text-sm font-bold tracking-tight transition-all relative",
                            activeTab === 'registered' ? "text-[#6b21a8]" : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        Registered Students
                        {activeTab === 'registered' && (
                            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6b21a8]" />
                        )}
                    </button>
                    <button 
                        onClick={() => setActiveTab('certified')}
                        className={cn(
                            "px-6 py-3 text-sm font-bold tracking-tight transition-all relative",
                            activeTab === 'certified' ? "text-[#6b21a8]" : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        Certified Students
                        {activeTab === 'certified' && (
                            <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#6b21a8]" />
                        )}
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-gray-500 text-xs font-medium uppercase tracking-wider">
                            <tr>
                                <th className="px-6 py-4">Student</th>
                                <th className="px-6 py-4">Course & Batch</th>
                                <th className="px-6 py-4">{activeTab === 'certified' ? 'Credential ID' : 'Roll Number'}</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            <AnimatePresence>
                                {filteredStudents.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="px-6 py-10 text-center text-gray-500">
                                            No students found matching your criteria.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredStudents.map((student) => (
                                        <motion.tr
                                            key={student._id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="hover:bg-purple-50/30 transition-colors group"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-linear-to-br from-purple-50 to-purple-100 flex items-center justify-center text-[#6b21a8] font-medium overflow-hidden border border-purple-100 group-hover:scale-110 transition-transform">
                                                        {student.picture ? (
                                                            <img src={student.picture} alt="" className="w-full h-full object-cover object-top rounded-full" />
                                                        ) : (
                                                            student.studentName.charAt(0)
                                                        )}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-800">{student.studentName}</p>
                                                        <p className="text-xs text-gray-500">{student.cnic || student.email || 'No CNIC'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-gray-600 font-medium">
                                                    {student.courseId?.title || student.courseSelection}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-0.5 whitespace-nowrap">
                                                    {student.batchName ? (
                                                        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-sm font-medium">{student.batchName}</span>
                                                    ) : (
                                                        <span className="text-red-400">Unassigned</span>
                                                    )}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                {activeTab === 'certified' ? (
                                                    <span className="font-mono text-sm font-medium text-indigo-600">{student.certificateId}</span>
                                                ) : student.rollNumber ? (
                                                    <span className="font-mono text-sm font-medium text-[#6b21a8]">{student.rollNumber}</span>
                                                ) : (
                                                    <span className="text-xs text-gray-400 italic">Pending</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={cn(
                                                    "text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-full",
                                                    student.enrollmentStatus === 'Pending' ? "bg-amber-100 text-amber-700" : "bg-purple-100 text-[#6b21a8]"
                                                )}>
                                                    {student.enrollmentStatus}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button onClick={() => openEditModal(student)} className="p-2 text-gray-400 hover:text-[#6b21a8] transition-colors">
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(student._id)}
                                                    className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </td>
                                        </motion.tr>
                                    ))
                                )}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                <div className="p-4 border-t border-gray-50 flex items-center justify-between">
                    <p className="text-xs text-gray-500 font-medium">
                        Showing {filteredStudents.length} of {students.length} students
                    </p>
                </div>
            </div>

            {/* Edit/Enroll Modal */}
            <AnimatePresence>
                {isEditModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-[#6b21a8] text-white">
                                <h2 className="text-xl font-medium flex items-center gap-2">
                                    <GraduationCap className="w-5 h-5" />
                                    Enroll Student
                                </h2>
                                <button onClick={() => setIsEditModalOpen(false)} className="opacity-70 hover:opacity-100">
                                    &times;
                                </button>
                            </div>
                            <form onSubmit={handleUpdateStudent} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                                    <select
                                        className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none focus:border-[#6b21a8] bg-gray-50"
                                        value={editStatus}
                                        onChange={e => setEditStatus(e.target.value)}
                                        required
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Enrolled">Enrolled</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Assign Batch</label>
                                    <select
                                        className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none focus:border-[#6b21a8] bg-gray-50"
                                        value={editBatchId}
                                        onChange={e => setEditBatchId(e.target.value)}
                                    >
                                        <option value="">Unassigned</option>
                                        {batches.map(b => (
                                            <option key={b._id} value={b._id}>{b.batchName} ({b.courseName})</option>
                                        ))}
                                    </select>
                                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">Assigning a batch for the first time will automatically generate their Roll Number.</p>
                                </div>

                                <div className="border-t border-gray-100 pt-4 mt-4">
                                    <label className="block text-xs font-bold text-[#6b21a8] uppercase tracking-widest mb-3">Certificate Information</label>
                                    
                                    <div className="space-y-3">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Certificate ID</label>
                                            <div className="flex gap-2">
                                                <Input 
                                                    value={editCertificateId} 
                                                    onChange={e => setEditCertificateId(e.target.value)} 
                                                    placeholder="SF-CERT-XXX-XXXXXX"
                                                    className="h-10"
                                                />
                                                <button 
                                                    type="button"
                                                    onClick={() => {
                                                        const s = students.find(x => x._id === editingId);
                                                        generateId(s?.studentName || 'STU');
                                                    }}
                                                    className="px-3 bg-purple-50 text-purple-700 rounded-lg text-xs font-bold border border-purple-100 hover:bg-purple-100 transition-colors whitespace-nowrap"
                                                >
                                                    Generate
                                                </button>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Completion Date</label>
                                            <Input 
                                                type="date"
                                                value={editCompletionDate} 
                                                onChange={e => setEditCompletionDate(e.target.value)} 
                                                className="h-10"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-1">Certificate Image</label>
                                            <input 
                                                type="file"
                                                accept="image/*"
                                                onChange={e => setCertificateFile(e.target.files[0])}
                                                className="block w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100 transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end gap-3">
                                    <Button type="button" variant="secondary" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
                                    <Button type="submit" className="bg-[#6b21a8] hover:bg-[#581c87] text-white">Save Changes</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Add Student Modal */}
            <AnimatePresence>
                {isAddModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl"
                        >
                            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-[#6b21a8] text-white">
                                <h2 className="text-xl font-medium flex items-center gap-2">
                                    <UserPlus className="w-5 h-5" />
                                    Add New Student
                                </h2>
                                <button onClick={() => setIsAddModalOpen(false)} className="opacity-70 hover:opacity-100">
                                    &times;
                                </button>
                            </div>
                            <form onSubmit={handleAddStudent} className="p-6 space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                                    <Input
                                        placeholder="Enter full name"
                                        value={addForm.studentName}
                                        onChange={e => setAddForm({ ...addForm, studentName: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">CNIC (User ID)</label>
                                    <Input
                                        type="text"
                                        placeholder="Enter 13-digit CNIC"
                                        value={addForm.cnic}
                                        onChange={e => setAddForm({ ...addForm, cnic: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                    <Input
                                        placeholder="Phone number"
                                        value={addForm.phoneNumber}
                                        onChange={e => setAddForm({ ...addForm, phoneNumber: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Assign Batch (Optional)</label>
                                    <select
                                        className="w-full h-11 px-4 rounded-xl border border-gray-200 outline-none focus:border-[#6b21a8] bg-gray-50 text-sm"
                                        value={addForm.batchId}
                                        onChange={e => setAddForm({ ...addForm, batchId: e.target.value })}
                                    >
                                        <option value="">Leave Unassigned</option>
                                        {batches.map(b => (
                                            <option key={b._id} value={b._id}>{b.batchName} ({b.courseName})</option>
                                        ))}
                                    </select>
                                    <p className="text-xs text-gray-400 mt-2 leading-relaxed">Assigning a batch now will auto-generate their Roll Number instantly.</p>
                                </div>

                                <div className="pt-4 flex justify-end gap-3">
                                    <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                                    <Button type="submit" className="bg-[#6b21a8] hover:bg-[#581c87] text-white">Create</Button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
};

export default StudentManagement;
