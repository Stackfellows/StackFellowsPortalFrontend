import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Lightbulb,
  Code,
  TrendingUp,
  MessageCircle,
  ThumbsUp,
  Award,
  AlertCircle,
  CheckCircle,
  X,
} from "lucide-react";
import api from "../utils/api";

const ProblemSolution = () => {
  const [problems, setProblems] = useState([]);
  const [stats, setStats] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [filterType, setFilterType] = useState("All");
  const [formData, setFormData] = useState({
    studentName: "",
    studentEmail: "",
    problemTitle: "",
    problemDescription: "",
    problemType: "Programming",
    codeSnippet: "",
    errorMessage: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [problemsRes, statsRes] = await Promise.all([
          api.get("/problems"),
          api.get("/problems/stats"),
        ]);
        setProblems(problemsRes.data.problems || []);
        setStats(statsRes.data.stats);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.studentName) newErrors.studentName = "Name is required";
    if (!formData.studentEmail) newErrors.studentEmail = "Email is required";
    if (!formData.problemTitle)
      newErrors.problemTitle = "Problem title is required";
    if (!formData.problemDescription)
      newErrors.problemDescription = "Problem description is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await api.post("/problems", formData);
      setProblems([response.data.problem, ...problems]);
      setShowModal(false);
      setFormData({
        studentName: "",
        studentEmail: "",
        problemTitle: "",
        problemDescription: "",
        problemType: "Programming",
        codeSnippet: "",
        errorMessage: "",
      });
    } catch (error) {
      console.error("Error submitting problem:", error);
      alert("Failed to submit problem");
    } finally {
      setSubmitting(false);
    }
  };

  const filteredProblems =
    filterType === "All"
      ? problems
      : problems.filter((p) => p.problemType === filterType);

  return (
    <section className="py-24 sm:py-32 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-100/20 rounded-full -mr-48 -mt-48 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-100/20 rounded-full -ml-48 -mb-48 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
              <Lightbulb className="w-4 h-4 text-indigo-600" />
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">
                Problem Solver Hub
              </span>
            </div>
            <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 leading-none tracking-tighter mb-6">
              Get Solutions to Your{" "}
              <span className="text-indigo-600">Programming & Career</span>{" "}
              Problems
            </h2>
            <p className="text-slate-500 text-sm sm:text-lg font-medium leading-relaxed mb-10">
              Post your questions and get expert solutions from our community
              and mentors. Whether it's a coding challenge or career guidance,
              we've got you covered.
            </p>
          </motion.div>

          {/* Quick Stats */}
          {stats && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8"
            >
              <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="text-2xl font-bold text-indigo-600">
                  {stats.totalProblems}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Total Problems
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="text-2xl font-bold text-emerald-600">
                  {stats.solvedProblems}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Solved
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="text-2xl font-bold text-amber-600">
                  {stats.openProblems}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Open
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="text-2xl font-bold text-purple-600">
                  {stats.programmingProblems}
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Programming
                </div>
              </div>
              <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="text-2xl font-bold text-rose-600">
                  {stats.solveRate}%
                </div>
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                  Solve Rate
                </div>
              </div>
            </motion.div>
          )}

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowModal(true)}
            className="px-8 py-4 bg-indigo-600 text-white font-bold uppercase tracking-widest text-[10px] rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 flex items-center justify-center gap-3 mx-auto"
          >
            <Code className="w-4 h-4" />
            Post Your Problem
          </motion.button>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-3 mb-12 flex-wrap">
          {["All", "Programming", "Career"].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                filterType === type
                  ? "bg-slate-900 text-white shadow-lg"
                  : "bg-white border border-slate-100 text-slate-600 hover:border-indigo-300"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Problems List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Problems Column */}
          <div className="lg:col-span-2 space-y-6">
            {loading ? (
              <div className="flex justify-center py-16">
                <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : filteredProblems.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-[2rem] border border-slate-100">
                <AlertCircle className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                  No problems found
                </p>
              </div>
            ) : (
              filteredProblems.map((problem, idx) => (
                <motion.div
                  key={problem._id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setSelectedProblem(problem)}
                  className="cursor-pointer group bg-white rounded-[2rem] border border-slate-100 p-6 sm:p-8 hover:border-indigo-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span
                          className={`px-3 py-1 rounded-lg text-[8px] font-bold uppercase tracking-widest ${
                            problem.problemType === "Programming"
                              ? "bg-indigo-50 text-indigo-600"
                              : "bg-purple-50 text-purple-600"
                          }`}
                        >
                          {problem.problemType}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-lg text-[8px] font-bold uppercase tracking-widest ${
                            problem.status === "Solved"
                              ? "bg-emerald-50 text-emerald-600"
                              : problem.status === "In Progress"
                                ? "bg-amber-50 text-amber-600"
                                : "bg-slate-50 text-slate-600"
                          }`}
                        >
                          {problem.status}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2">
                        {problem.problemTitle}
                      </h3>
                    </div>
                    {problem.status === "Solved" && (
                      <CheckCircle className="w-6 h-6 text-emerald-500 shrink-0" />
                    )}
                  </div>

                  <p className="text-slate-600 text-sm font-medium mb-4 line-clamp-3">
                    {problem.problemDescription}
                  </p>

                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <div className="flex gap-6">
                      <div className="flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        {problem.comments?.length || 0} Comments
                      </div>
                      <div className="flex items-center gap-2">
                        <ThumbsUp className="w-4 h-4" />
                        {problem.helpful || 0} Helpful
                      </div>
                    </div>
                    <span className="text-slate-400">
                      {new Date(problem.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Featured Solved */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-emerald-50 to-emerald-100/50 rounded-3xl border border-emerald-200 p-6"
            >
              <h4 className="text-sm font-bold text-emerald-900 mb-4 flex items-center gap-2 uppercase tracking-widest">
                <Award className="w-4 h-4" /> Recently Solved
              </h4>
              <div className="space-y-3">
                {problems
                  .filter((p) => p.status === "Solved")
                  .slice(0, 3)
                  .map((problem, idx) => (
                    <div
                      key={problem._id}
                      onClick={() => setSelectedProblem(problem)}
                      className="cursor-pointer p-3 bg-white rounded-xl border border-emerald-100 hover:border-emerald-300 transition-colors"
                    >
                      <p className="text-xs font-bold text-slate-900 line-clamp-2 hover:text-emerald-600">
                        {problem.problemTitle}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Solved by: {problem.solvedBy || "Admin"}
                      </p>
                    </div>
                  ))}
              </div>
            </motion.div>

            {/* Top Contributors */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm"
            >
              <h4 className="text-sm font-bold text-slate-900 mb-4 uppercase tracking-widest">
                Community Stats
              </h4>
              <div className="space-y-3 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <span>Total Discussions</span>
                  <span className="text-indigo-600 font-black">
                    {problems.length}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-slate-100">
                  <span>This Week</span>
                  <span className="text-indigo-600 font-black">
                    {
                      problems.filter(
                        (p) =>
                          new Date(p.timestamp) >
                          new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
                      ).length
                    }
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Average Response</span>
                  <span className="text-indigo-600 font-black">2-4 hrs</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Modal for Posting Problem */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4 pt-20 sm:pt-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 40 }}
              className="bg-white rounded-3xl sm:rounded-4xl max-w-2xl w-full max-h-[85vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 bg-white border-b border-slate-100 px-4 sm:px-10 py-4 sm:py-6 flex items-center justify-between rounded-t-3xl sm:rounded-t-4xl">
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Post Your Problem
                </h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-4 sm:p-10 space-y-5 sm:space-y-6"
              >
                {/* Name */}
                <div>
                  <label className="text-[9px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-widest block mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="studentName"
                    value={formData.studentName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.studentName
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  />
                  {errors.studentName && (
                    <p className="text-red-500 text-xs font-semibold mt-1">
                      {errors.studentName}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="text-[9px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-widest block mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="studentEmail"
                    value={formData.studentEmail}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg sm:rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.studentEmail
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  />
                  {errors.studentEmail && (
                    <p className="text-red-500 text-xs font-semibold mt-1">
                      {errors.studentEmail}
                    </p>
                  )}
                </div>

                {/* Problem Type */}
                <div>
                  <label className="text-[9px] sm:text-[10px] font-semibold text-slate-600 uppercase tracking-widest block mb-2">
                    Problem Type *
                  </label>
                  <select
                    name="problemType"
                    value={formData.problemType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  >
                    <option value="Programming">Programming Challenge</option>
                    <option value="Career">Career Guidance</option>
                  </select>
                </div>

                {/* Title */}
                <div>
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest block mb-2">
                    Problem Title *
                  </label>
                  <input
                    type="text"
                    name="problemTitle"
                    value={formData.problemTitle}
                    onChange={handleChange}
                    placeholder="Brief title of your problem"
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${
                      errors.problemTitle
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  />
                  {errors.problemTitle && (
                    <p className="text-red-500 text-xs font-bold mt-1">
                      {errors.problemTitle}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div>
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest block mb-2">
                    Detailed Description *
                  </label>
                  <textarea
                    name="problemDescription"
                    value={formData.problemDescription}
                    onChange={handleChange}
                    placeholder="Describe your problem in detail. Include what you've tried, what you expect, and what actually happened."
                    rows="5"
                    className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none ${
                      errors.problemDescription
                        ? "border-red-300 bg-red-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  />
                  {errors.problemDescription && (
                    <p className="text-red-500 text-xs font-bold mt-1">
                      {errors.problemDescription}
                    </p>
                  )}
                </div>

                {/* Code Snippet */}
                {formData.problemType === "Programming" && (
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest block mb-2">
                      Code Snippet (Optional)
                    </label>
                    <textarea
                      name="codeSnippet"
                      value={formData.codeSnippet}
                      onChange={handleChange}
                      placeholder="Paste the relevant code here..."
                      rows="4"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none font-mono text-sm"
                    />
                  </div>
                )}

                {/* Error Message */}
                {formData.problemType === "Programming" && (
                  <div>
                    <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest block mb-2">
                      Error Message (Optional)
                    </label>
                    <input
                      type="text"
                      name="errorMessage"
                      value={formData.errorMessage}
                      onChange={handleChange}
                      placeholder="Any error messages you're seeing..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    />
                  </div>
                )}

                {/* Submit Button */}
                <div className="flex gap-3 pt-6">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border border-slate-200 text-slate-700 font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-slate-50 transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 px-6 py-3 bg-indigo-600 text-white font-bold uppercase tracking-widest text-[10px] rounded-xl hover:bg-indigo-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    Post Problem
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Problem Detail Modal */}
      <AnimatePresence>
        {selectedProblem && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-4xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <div className="sticky top-0 bg-white border-b border-slate-100 px-6 sm:px-10 py-6 flex items-center justify-between">
                <h3 className="text-2xl font-extrabold text-slate-900 flex-1">
                  {selectedProblem.problemTitle}
                </h3>
                <button
                  onClick={() => setSelectedProblem(null)}
                  className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5 text-slate-500" />
                </button>
              </div>

              <div className="p-6 sm:p-10 space-y-8">
                {/* Metadata */}
                <div className="flex flex-wrap gap-4 items-center">
                  <span
                    className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest ${
                      selectedProblem.problemType === "Programming"
                        ? "bg-indigo-50 text-indigo-600"
                        : "bg-purple-50 text-purple-600"
                    }`}
                  >
                    {selectedProblem.problemType}
                  </span>
                  <span
                    className={`px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest ${
                      selectedProblem.status === "Solved"
                        ? "bg-emerald-50 text-emerald-600"
                        : selectedProblem.status === "In Progress"
                          ? "bg-amber-50 text-amber-600"
                          : "bg-slate-50 text-slate-600"
                    }`}
                  >
                    {selectedProblem.status}
                  </span>
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-auto">
                    {selectedProblem.views || 0} views •{" "}
                    {new Date(selectedProblem.timestamp).toLocaleDateString()}
                  </span>
                </div>

                {/* Description */}
                <div>
                  <h4 className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-3">
                    Problem Description
                  </h4>
                  <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                    {selectedProblem.problemDescription}
                  </p>
                </div>

                {/* Code Snippet */}
                {selectedProblem.codeSnippet && (
                  <div>
                    <h4 className="text-sm font-bold text-slate-600 uppercase tracking-widest mb-3">
                      Code
                    </h4>
                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl overflow-x-auto text-sm font-mono whitespace-pre-wrap break-all">
                      {selectedProblem.codeSnippet}
                    </pre>
                  </div>
                )}

                {/* Error Message */}
                {selectedProblem.errorMessage && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-red-700 uppercase tracking-widest mb-2">
                      Error Message
                    </h4>
                    <p className="text-red-600 font-mono text-sm whitespace-pre-wrap">
                      {selectedProblem.errorMessage}
                    </p>
                  </div>
                )}

                {/* Solution */}
                {selectedProblem.solution && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
                    <h4 className="text-sm font-bold text-emerald-700 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" /> Solution
                    </h4>
                    <p className="text-emerald-900 leading-relaxed whitespace-pre-wrap">
                      {selectedProblem.solution}
                    </p>
                    {selectedProblem.solvedBy && (
                      <p className="text-[10px] text-emerald-600 uppercase tracking-widest mt-4 font-bold">
                        Solved by: {selectedProblem.solvedBy}
                      </p>
                    )}
                  </div>
                )}

                {/* No Solution Yet */}
                {!selectedProblem.solution && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 text-center">
                    <p className="text-amber-700 font-bold uppercase tracking-widest text-[10px]">
                      Solution coming soon! Our experts are working on this.
                    </p>
                  </div>
                )}

                {/* Engagement Stats */}
                <div className="flex gap-4 pt-4 border-t border-slate-100">
                  <button className="flex-1 py-3 bg-slate-50 hover:bg-indigo-50 rounded-xl transition-colors flex items-center justify-center gap-2 text-slate-600 hover:text-indigo-600 font-bold text-sm">
                    <ThumbsUp className="w-4 h-4" />
                    Helpful ({selectedProblem.helpful || 0})
                  </button>
                  <button className="flex-1 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors flex items-center justify-center gap-2 text-slate-600 font-bold text-sm">
                    Not Helpful ({selectedProblem.unhelpful || 0})
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProblemSolution;
