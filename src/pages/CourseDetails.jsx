import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { Clock, BookOpen, CheckCircle, Award, Users, ArrowRight, BookMarked, Wallet, CalendarDays, BarChart, ShieldCheck } from 'lucide-react';
import api from '../utils/api';
import { Helmet } from 'react-helmet-async';

const CourseDetails = () => {
    const { id } = useParams();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/courses/${id}`);
                setCourse(response.data);
            } catch (error) {
                console.error('Error fetching course:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourse();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <div className="flex-grow flex items-center justify-center pt-24">
                    <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <Footer />
            </div>
        );
    }

    if (!course) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Navbar />
                <div className="flex-grow flex items-center justify-center pt-24">
                    <div className="text-center">
                        <h2 className="text-2xl font-semibold text-gray-800">Course not found</h2>
                        <Link to="/" className="text-purple-600 hover:underline mt-4 inline-block">Return to Home</Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white font-sans text-gray-900">
            <Helmet>
                <title>{course.title} Professional Course | Stack Fellows</title>
                <meta name="description" content={`Master ${course.title} with Stack Fellows. ${course.description.substring(0, 120)}... Enroll now for project-based professional training.`} />
                <meta name="keywords" content={`${course.title} course Lahore, learn ${course.title} 2026, ${course.title} certification, full stack web development, MERN stack, AI integration in ${course.title}, professional web development training, stack fellows courses`} />
                <meta property="og:title" content={`${course.title} | Stack Fellows Professional Training`} />
                <meta property="og:description" content={course.description.substring(0, 150)} />
            </Helmet>
            <Navbar />

            {/* Course Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-gray-900 overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <img
                        src={course.image || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80'}
                        alt="Background"
                        className="w-full h-full object-cover blur-sm"
                    />
                    <div className="absolute inset-0 bg-gray-900/80 mix-blend-multiply"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-white"
                        >
                            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-sm font-semibold uppercase tracking-wider mb-6 border border-purple-500/30">
                                <Award className="w-4 h-4" /> Premium Course
                            </span>
                            <h1 className="text-4xl lg:text-6xl font-semibold mb-6 uppercase tracking-tight">
                                {course.title}
                            </h1>
                            <p className="text-lg text-gray-300 mb-8 leading-relaxed max-w-xl">
                                {course.description}
                            </p>

                            <div className="flex flex-wrap gap-4 mb-10">
                                <div className="flex items-center gap-2 bg-gray-800/80 rounded-xl px-4 py-3 border border-gray-700 backdrop-blur-md">
                                    <Clock className="w-5 h-5 text-purple-400" />
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium uppercase">Duration</p>
                                        <p className="font-semibold">{course.duration}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 bg-gray-800/80 rounded-xl px-4 py-3 border border-gray-700 backdrop-blur-md">
                                    <Wallet className="w-5 h-5 text-green-400" />
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium uppercase">Fee</p>
                                        <p className="font-semibold">Rs. {course.fee?.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            <Link to={`/apply/${course._id}`}>
                                <button className="h-14 px-10 text-lg font-medium rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-900/20 transition-all flex items-center justify-center gap-3">
                                    Enroll Now <ArrowRight className="w-5 h-5" />
                                </button>
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="hidden lg:block relative"
                        >
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gray-800">
                                <img
                                    src={course.image || 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80'}
                                    alt={course.title}
                                    className="w-full object-cover h-[400px]"
                                />
                            </div>
                            {/* Floating Stats */}
                            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-2xl border border-gray-100 flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                                    <Users className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-gray-900">Fast</p>
                                    <p className="text-xs text-gray-500 font-medium uppercase">Filling Seats</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Course Content Details */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-3 gap-12">

                        {/* Main Info */}
                        <div className="lg:col-span-2 space-y-8">

                            {/* Course Overview */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                                    <BookMarked className="w-6 h-6 text-purple-600" />
                                    📚 Course Overview
                                </h2>
                                <div className="space-y-4 text-gray-600 leading-relaxed">
                                    <p className="text-lg bg-purple-50 p-6 rounded-2xl border border-purple-100 italic text-purple-900">
                                        "{course.description}"
                                    </p>
                                    <p>We have successfully launched our <strong>2-Month Complete Professional Course</strong>, designed to help students build practical skills from basic to advanced level.</p>
                                    <div className="grid sm:grid-cols-2 gap-3 mt-4">
                                        {[
                                            "Strong foundational knowledge",
                                            "Hands-on practical training",
                                            "Real-world project experience",
                                            "Professional learning environment"
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-start gap-3 bg-gray-50 p-4 rounded-xl">
                                                <CheckCircle className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
                                                <span className="text-sm text-gray-700">{item}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-3 mt-4 bg-amber-50 border border-amber-200 p-4 rounded-xl">
                                        <Award className="w-6 h-6 text-amber-500 shrink-0" />
                                        <p className="text-amber-800 font-medium text-sm">🎓 Free E-Certificate will be awarded after successful completion of the course.</p>
                                    </div>
                                </div>
                            </div>

                            {/* Course Objectives */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                                    <ShieldCheck className="w-6 h-6 text-purple-600" />
                                    🎯 Course Objectives
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        "Develop industry-relevant skills",
                                        "Build confidence in practical work",
                                        "Improve problem-solving ability",
                                        "Prepare students for freelancing & job market",
                                        "Provide career guidance and mentorship",
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start gap-3 bg-purple-50/50 p-4 rounded-xl">
                                            <CheckCircle className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
                                            <span className="text-gray-700 font-medium">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* What Makes It Special */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                                    <Award className="w-6 h-6 text-purple-600" />
                                    🎁 What Makes This Course Special?
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        "Beginner Friendly",
                                        "Step-by-Step Learning Structure",
                                        "Practical Assignments",
                                        "Real Projects",
                                        "Career Guidance",
                                        "Professional Mentorship",
                                        "Free E-Certificate",
                                        "2 Months Complete Training"
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 bg-green-50 p-3 rounded-xl border border-green-100">
                                            <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                                                <CheckCircle className="w-4 h-4 text-white" />
                                            </div>
                                            <span className="text-green-800 font-medium text-sm">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Course Rules */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                                    <BookOpen className="w-6 h-6 text-purple-600" />
                                    📜 10 Important Course Rules & Enrollment Policies
                                </h2>
                                <div className="space-y-3">
                                    {[
                                        { num: "01", rule: "Minimum 80% Attendance Required to qualify for certification." },
                                        { num: "02", rule: "Weekly Assignments are Mandatory for skill development." },
                                        { num: "03", rule: "Final Project Submission is Compulsory for certificate eligibility." },
                                        { num: "04", rule: "Free E-Certificate will be provided after successful course completion." },
                                        { num: "05", rule: "Discipline & Professional Behavior Required in all sessions." },
                                        { num: "06", rule: "Timely Fee Payment Policy must be followed." },
                                        { num: "07", rule: "Active Participation Encouraged during training." },
                                        { num: "08", rule: "Limited Seats Available – Early registration recommended." },
                                        { num: "09", rule: "Practical-Based Learning (70% Practical – 30% Theory)." },
                                        { num: "10", rule: "No Refund Policy After Course Start (ensures serious enrollment)." },
                                    ].map((item, i) => (
                                        <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-purple-50 transition-colors border border-gray-100">
                                            <span className="text-xs font-bold text-purple-600 bg-purple-100 rounded-lg px-2 py-1 shrink-0">{item.num}</span>
                                            <p className="text-gray-700 text-sm">{item.rule}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Who Can Join */}
                            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100">
                                <h2 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                                    <Users className="w-6 h-6 text-purple-600" />
                                    👨‍🎓 Who Can Join?
                                </h2>
                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                    {["Students", "Beginners", "Job Seekers", "Freelancers", "Business Owners", "Anyone who wants to learn and grow professionally"].map((who, i) => (
                                        <div key={i} className="text-center p-4 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border border-purple-100">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-lg mx-auto mb-2">
                                                👤
                                            </div>
                                            <p className="text-sm font-medium text-gray-700">{who}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Why Enroll Now */}
                            <div className="bg-gradient-to-r from-purple-700 to-pink-600 p-8 md:p-10 rounded-3xl shadow-xl text-white">
                                <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
                                    🔥 Why Enroll Now?
                                </h2>
                                <div className="grid sm:grid-cols-2 gap-4">
                                    {[
                                        "Upgrade Your Skills",
                                        "Build Your Career",
                                        "Learn from Experienced Instructor",
                                        "Get Certified",
                                        "Start Earning Opportunities"
                                    ].map((reason, i) => (
                                        <div key={i} className="flex items-center gap-3 bg-white/15 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                                            <CheckCircle className="w-5 h-5 text-green-300 shrink-0" />
                                            <span className="font-medium">{reason}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8">
                                    <Link to={`/apply/${course._id}`}>
                                        <button className="w-full sm:w-auto px-10 py-4 bg-white text-purple-700 hover:bg-purple-50 font-semibold rounded-2xl transition-all shadow-lg flex items-center justify-center gap-2 text-lg">
                                            Apply for Admission <ArrowRight className="w-5 h-5" />
                                        </button>
                                    </Link>
                                </div>
                            </div>

                        </div>


                        {/* Sidebar Info */}
                        <div className="space-y-6">
                            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 sticky top-24">
                                <h3 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-100 pb-4">Course Highlights</h3>
                                <div className="space-y-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                                            <CalendarDays className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium uppercase">Duration</p>
                                            <p className="text-gray-900 font-semibold">{course.duration}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                                            <BarChart className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium uppercase">Level</p>
                                            <p className="text-gray-900 font-semibold">Beginner to Advanced</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600">
                                            <Award className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-gray-500 font-medium uppercase">Certificate</p>
                                            <p className="text-gray-900 font-semibold">Yes, upon completion</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-8 border-t border-gray-100">
                                    <p className="text-3xl font-bold text-gray-900 mb-4 whitespace-nowrap">
                                        <span className="text-sm font-medium text-gray-500 uppercase tracking-widest block mb-1">Total Fee</span>
                                        Rs. {course.fee?.toLocaleString()}
                                    </p>
                                    <Link to={`/apply/${course._id}`}>
                                        <button className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-2xl transition-all shadow-lg shadow-purple-900/20 text-lg flex justify-center items-center gap-2">
                                            Apply for Admission <ArrowRight className="w-5 h-5" />
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default CourseDetails;
