import React, { useState, useEffect } from 'react';
import AdminLayout from '../components/AdminLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Star, Trash2, CheckCircle, Clock, Search } from 'lucide-react';
import api from '../utils/api';

const ReviewManagement = () => {
    const [reviews, setReviews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('All'); // All, Featured, Pending
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchReviews();
    }, []);

    const fetchReviews = async () => {
        try {
            setLoading(true);
            const res = await api.get('/api/reviews/admin');
            setReviews(res.data);
        } catch (err) {
            console.error('Error fetching reviews:', err);
        } finally {
            setLoading(false);
        }
    };

    const toggleFeature = async (id) => {
        try {
            const res = await api.patch(`/api/reviews/${id}/feature`);
            setReviews(prev => prev.map(r => r._id === id ? res.data : r));
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const deleteReview = async (id) => {
        if (!window.confirm('Are you sure you want to delete this review?')) return;
        try {
            await api.delete(`/api/reviews/${id}`);
            setReviews(prev => prev.filter(r => r._id !== id));
        } catch (err) {
            alert('Failed to delete review');
        }
    };

    const filteredReviews = reviews.filter(r => {
        const matchesSearch = r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            r.content.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filter === 'All' || 
                            (filter === 'Featured' && r.isFeatured) || 
                            (filter === 'Pending' && !r.isFeatured);
        return matchesSearch && matchesFilter;
    });

    return (
        <AdminLayout title="Student Feedback">
            <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6 mb-8 sm:mb-10">
                <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
                    <div className="relative group flex-1 sm:flex-initial">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-purple-600 transition-colors" />
                        <input 
                            type="text" 
                            placeholder="Search feedback..."
                            className="pl-11 pr-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-medium outline-none focus:ring-4 focus:ring-purple-600/5 focus:border-purple-600 transition-all w-full sm:w-64"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <select 
                        className="px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm font-bold text-gray-600 outline-none focus:border-purple-600 cursor-pointer"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                    >
                        <option value="All">All Reviews</option>
                        <option value="Featured">Featured</option>
                        <option value="Pending">Pending Approval</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
                    <Clock className="w-10 h-10 text-purple-600 animate-spin mb-4" />
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">Syncing student feedback...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredReviews.map((review, idx) => (
                            <motion.div
                                key={review._id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ delay: idx * 0.05 }}
                                className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col justify-between"
                            >
                                <div>
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-purple-100 flex items-center justify-center overflow-hidden border border-purple-50">
                                                <img 
                                                    src={review.profileImage || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.studentName}`} 
                                                    alt={review.studentName} 
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <div className="max-w-[150px] sm:max-w-none">
                                                <h3 className="text-sm sm:text-base font-bold text-gray-800 tracking-tight truncate">{review.studentName}</h3>
                                                <p className="text-[9px] sm:text-[10px] font-bold text-purple-600 uppercase tracking-widest truncate">{review.courseName}</p>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => deleteReview(review._id)}
                                            className="p-2 text-gray-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all flex-shrink-0"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex gap-1 mb-4">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
                                        ))}
                                    </div>

                                    <p className="text-gray-500 text-sm font-medium leading-relaxed italic line-clamp-4">
                                        "{review.content}"
                                    </p>
                                </div>

                                <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        {review.isFeatured ? (
                                            <span className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-green-600 uppercase tracking-widest bg-green-50 px-2 sm:px-3 py-1.5 rounded-full">
                                                <CheckCircle className="w-3 h-3" /> Live
                                            </span>
                                        ) : (
                                            <span className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest bg-gray-50 px-2 sm:px-3 py-1.5 rounded-full">
                                                <Clock className="w-3 h-3" /> Pending
                                            </span>
                                        )}
                                    </div>

                                    <button
                                        onClick={() => toggleFeature(review._id)}
                                        className={`px-3 sm:px-4 py-2 rounded-xl text-[9px] sm:text-[10px] font-bold uppercase tracking-widest transition-all ${
                                            review.isFeatured 
                                            ? 'bg-red-50 text-red-600 hover:bg-red-100' 
                                            : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md sm:shadow-lg shadow-indigo-200'
                                        }`}
                                    >
                                        {review.isFeatured ? 'Remove' : 'Feature'}
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            )}
            
            {!loading && filteredReviews.length === 0 && (
                <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-100">
                    <MessageSquare className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">No reviews found matching your criteria.</p>
                </div>
            )}
        </AdminLayout>
    );
};

export default ReviewManagement;
