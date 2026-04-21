import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Send,
  CheckCircle,
  AlertCircle,
  Trash2,
  Edit,
  Search,
  Filter,
} from "lucide-react";
import api from "../utils/api";

const AdminProblems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [solutionForm, setSolutionForm] = useState({
    solution: "",
    solvedBy: "",
  });

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const res = await api.get("/problems");
      setProblems(res.data.problems || []);
    } catch (error) {
      console.error("Error fetching problems:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePostSolution = async (problemId) => {
    if (!solutionForm.solution || !solutionForm.solvedBy) {
      alert("Please fill all fields");
      return;
    }

    try {
      await api.put(`/problems/${problemId}/solve`, solutionForm);
      setSolutionForm({ solution: "", solvedBy: "" });
      setEditing(null);
      fetchProblems();
    } catch (error) {
      console.error("Error posting solution:", error);
    }
  };

  const handleDelete = async (problemId) => {
    if (window.confirm("Delete this problem?")) {
      try {
        await api.delete(`/problems/${problemId}`);
        fetchProblems();
      } catch (error) {
        console.error("Error deleting problem:", error);
      }
    }
  };

  const filteredProblems = problems.filter((p) => {
    const matchesSearch = p.problemTitle
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "All" || p.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div
      className="min-h-screen bg-slate-50"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">
            Problem Management
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Review and solve student problems and career questions
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filter & Search */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search problems..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
          >
            <option value="All">All Status</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Solved">Solved</option>
          </select>
        </div>

        {/* Problems Table */}
        {loading ? (
          <div className="flex justify-center py-16">
            <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : filteredProblems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-lg border border-slate-100">
            <AlertCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 font-medium">No problems found</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredProblems.map((problem) => (
              <motion.div
                key={problem._id}
                layout
                className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow"
              >
                {/* Problem Info */}
                <div className="p-4 sm:p-6 border-b border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">
                        {problem.problemTitle}
                      </h3>
                      <p className="text-slate-600 text-sm line-clamp-2">
                        {problem.problemDescription}
                      </p>
                    </div>
                    <div className="flex gap-2 flex-wrap sm:flex-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          problem.problemType === "Programming"
                            ? "bg-indigo-100 text-indigo-700"
                            : "bg-purple-100 text-purple-700"
                        }`}
                      >
                        {problem.problemType}
                      </span>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${
                          problem.status === "Solved"
                            ? "bg-emerald-100 text-emerald-700"
                            : problem.status === "In Progress"
                              ? "bg-amber-100 text-amber-700"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {problem.status}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-500">
                    <strong>From:</strong> {problem.studentName} (
                    {problem.studentEmail})
                  </p>
                </div>

                {/* Problem Details */}
                {problem.codeSnippet && (
                  <div className="px-4 sm:px-6 py-4 bg-slate-50 border-b border-slate-100">
                    <p className="text-xs font-semibold text-slate-600 uppercase mb-2">
                      Code Snippet:
                    </p>
                    <pre className="bg-slate-900 text-slate-100 p-3 rounded text-xs overflow-x-auto max-h-40 whitespace-pre-wrap break-all">
                      {problem.codeSnippet}
                    </pre>
                  </div>
                )}

                {/* Solution Section */}
                {editing === problem._id ? (
                  <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100">
                    <h4 className="font-bold text-slate-900 mb-3">
                      Post Solution:
                    </h4>
                    <textarea
                      value={solutionForm.solution}
                      onChange={(e) =>
                        setSolutionForm((prev) => ({
                          ...prev,
                          solution: e.target.value,
                        }))
                      }
                      placeholder="Provide the solution here..."
                      rows="5"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none mb-3 text-sm"
                    />
                    <input
                      type="text"
                      value={solutionForm.solvedBy}
                      onChange={(e) =>
                        setSolutionForm((prev) => ({
                          ...prev,
                          solvedBy: e.target.value,
                        }))
                      }
                      placeholder="Your name"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-3 text-sm"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handlePostSolution(problem._id)}
                        className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold text-sm flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" /> Post Solution
                      </button>
                      <button
                        onClick={() => setEditing(null)}
                        className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-semibold text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : problem.solution ? (
                  <div className="p-4 sm:p-6 bg-emerald-50 border-t border-emerald-200">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-emerald-600" />
                      <h4 className="font-bold text-emerald-900">
                        Solution (by {problem.solvedBy})
                      </h4>
                    </div>
                    <p className="text-slate-700 text-sm whitespace-pre-wrap">
                      {problem.solution}
                    </p>
                  </div>
                ) : null}

                {/* Actions */}
                <div className="px-4 sm:px-6 py-3 bg-slate-50 flex flex-wrap gap-2 justify-end">
                  {problem.status !== "Solved" && (
                    <button
                      onClick={() => setEditing(problem._id)}
                      className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold text-sm flex items-center gap-2"
                    >
                      <Edit className="w-4 h-4" /> Add Solution
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(problem._id)}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-semibold text-sm flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProblems;
