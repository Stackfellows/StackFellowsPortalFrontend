import React, { useState, useEffect } from "react";
import AdminLayout from "../components/AdminLayout";
import {
  Plus,
  Trash2,
  Clock,
  Upload,
  X,
  DollarSign,
  Users,
  Edit2,
} from "lucide-react";
import Button from "../components/Button";
import Input from "../components/Input";
import { motion, AnimatePresence } from "framer-motion";
import api from "../utils/api";

const CourseManagement = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
    duration: "",
    fee: "",
  });
  const [batches, setBatches] = useState([
    { name: "", startDate: "", seats: 30 },
  ]);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get("/courses");
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const addBatch = () =>
    setBatches([...batches, { name: "", startDate: "", seats: 30 }]);
  const removeBatch = (i) => setBatches(batches.filter((_, idx) => idx !== i));
  const updateBatch = (i, field, value) => {
    setBatches((prev) =>
      prev.map((b, idx) => (idx === i ? { ...b, [field]: value } : b)),
    );
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    if (!editingId && !imageFile) {
      alert("Please select a course image");
      return;
    }
    setSubmitting(true);
    try {
      const formData = new FormData();
      Object.entries(newCourse).forEach(([k, v]) => formData.append(k, v));
      if (imageFile) formData.append("image", imageFile);
      formData.append("batches", JSON.stringify(batches.filter((b) => b.name)));

      if (editingId) {
        // Update existing course
        await api.put(`/courses/${editingId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        // Create new course
        await api.post("/courses", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }

      setNewCourse({ title: "", description: "", duration: "", fee: "" });
      setBatches([{ name: "", startDate: "", seats: 30 }]);
      setImageFile(null);
      setImagePreview(null);
      setShowAddForm(false);
      setEditingId(null);
      fetchCourses();
    } catch (error) {
      alert(
        "Error saving course: " +
          (error.response?.data?.message || error.message),
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this course?")) {
      try {
        await api.delete(`/courses/${id}`);
        setCourses(courses.filter((c) => c._id !== id));
      } catch (error) {
        alert("Error deleting course");
      }
    }
  };

  const startEditingCourse = (course) => {
    setNewCourse({
      title: course.title,
      description: course.description,
      duration: course.duration,
      fee: course.fee,
    });
    setBatches(
      course.batches && course.batches.length > 0
        ? course.batches
        : [{ name: "", startDate: "", seats: 30 }],
    );
    setImagePreview(course.image);
    setImageFile(null);
    setEditingId(course._id);
    setShowAddForm(true);
  };

  const handleCancel = () => {
    setShowAddForm(false);
    setEditingId(null);
    setImageFile(null);
    setImagePreview(null);
    setNewCourse({ title: "", description: "", duration: "", fee: "" });
    setBatches([{ name: "", startDate: "", seats: 30 }]);
  };

  return (
    <AdminLayout title="Manage Courses">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-medium text-gray-800">Course List</h2>
          <Button
            onClick={() =>
              showAddForm ? handleCancel() : setShowAddForm(true)
            }
            className="flex items-center gap-2"
          >
            {showAddForm ? (
              <>
                <X className="w-4 h-4" /> Cancel
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Add New Course
              </>
            )}
          </Button>
        </div>

        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-5">
                {editingId ? "Edit Course" : "Add New Course"}
              </h3>
              <form onSubmit={handleAddCourse} className="space-y-5">
                <div className="grid md:grid-cols-3 gap-4">
                  <Input
                    label="Course Title"
                    placeholder="e.g. Full Stack Web Development"
                    value={newCourse.title}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, title: e.target.value })
                    }
                    required
                  />
                  <Input
                    label="Duration"
                    placeholder="e.g. 6 Months"
                    value={newCourse.duration}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, duration: e.target.value })
                    }
                    required
                  />
                  <Input
                    label="Course Fee (Rs.)"
                    type="number"
                    placeholder="e.g. 25000"
                    value={newCourse.fee}
                    onChange={(e) =>
                      setNewCourse({ ...newCourse, fee: e.target.value })
                    }
                    icon={DollarSign}
                  />
                </div>

                {/* Batch Manager */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-gray-700">
                      Batches
                    </label>
                    <button
                      type="button"
                      onClick={addBatch}
                      className="text-xs font-medium text-[#6b21a8] flex items-center gap-1 hover:underline"
                    >
                      <Plus className="w-3 h-3" /> Add Batch
                    </button>
                  </div>
                  {batches.map((batch, i) => (
                    <div key={i} className="grid grid-cols-3 gap-3 items-end">
                      <Input
                        label="Batch Name"
                        placeholder="e.g. Batch 01"
                        value={batch.name}
                        onChange={(e) => updateBatch(i, "name", e.target.value)}
                      />
                      <Input
                        label="Start Date"
                        type="date"
                        value={batch.startDate}
                        onChange={(e) =>
                          updateBatch(i, "startDate", e.target.value)
                        }
                      />
                      <div className="flex gap-2 items-end">
                        <Input
                          label="Seats"
                          type="number"
                          value={batch.seats}
                          onChange={(e) =>
                            updateBatch(i, "seats", e.target.value)
                          }
                        />
                        {batches.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeBatch(i)}
                            className="mb-1 p-2 text-red-400 hover:text-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Course Image
                  </label>
                  <div
                    className="border-2 border-dashed border-gray-200 rounded-xl p-4 cursor-pointer hover:border-[#6b21a8] transition-colors"
                    onClick={() =>
                      document.getElementById("courseImageInput").click()
                    }
                  >
                    {imagePreview ? (
                      <div>
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-36 object-cover rounded-lg"
                        />
                        <p className="text-xs text-center text-gray-500 mt-2">
                          {imageFile?.name}
                        </p>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center py-5 text-gray-400">
                        <Upload className="w-7 h-7 mb-2" />
                        <p className="text-sm font-medium">
                          Click to upload image → Cloudinary
                        </p>
                      </div>
                    )}
                    <input
                      id="courseImageInput"
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">
                    Description
                  </label>
                  <textarea
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#6b21a8]/20 focus:border-[#6b21a8] transition-all min-h-[80px]"
                    placeholder="Course details..."
                    value={newCourse.description}
                    onChange={(e) =>
                      setNewCourse({
                        ...newCourse,
                        description: e.target.value,
                      })
                    }
                    required
                  ></textarea>
                </div>
                <Button type="submit" className="w-full" disabled={submitting}>
                  {submitting
                    ? editingId
                      ? "Updating..."
                      : "Uploading..."
                    : editingId
                      ? "Update Course"
                      : "Save Course"}
                </Button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-10">
              <div className="w-8 h-8 border-4 border-[#6b21a8] border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
              <p className="text-gray-500">Loading courses...</p>
            </div>
          ) : courses.length === 0 ? (
            <p className="text-gray-500 col-span-full text-center py-10">
              No courses added yet.
            </p>
          ) : (
            courses.map((course) => (
              <motion.div
                key={course._id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 group hover:shadow-md transition-shadow"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={
                      course.image ||
                      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070"
                    }
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <button
                      onClick={() => startEditingCourse(course)}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-blue-500 hover:bg-blue-500 hover:text-white transition-all shadow-sm"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(course._id)}
                      className="p-2 bg-white/90 backdrop-blur-sm rounded-lg text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[#C9A227] text-xs font-medium uppercase tracking-widest">
                      <Clock className="w-3 h-3" />
                      {course.duration}
                    </div>
                    {course.fee > 0 && (
                      <span className="text-xs font-medium text-[#6b21a8] bg-purple-50 px-2 py-1 rounded-full">
                        Rs. {course.fee?.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <h3 className="font-medium text-gray-900 line-clamp-1">
                    {course.title}
                  </h3>
                  {course.batches?.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {course.batches.map((b, i) => (
                        <span
                          key={i}
                          className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full font-medium flex items-center gap-1"
                        >
                          <Users className="w-2.5 h-2.5" />
                          {b.name}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
                    {course.description}
                  </p>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default CourseManagement;
