import React, { useState, useEffect } from "react";
import {
  Camera,
  Send,
  User,
  Phone,
  Mail,
  IdCard,
  BookOpen,
  MapPin,
  Calendar,
  Clock,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Info,
  ShieldCheck,
} from "lucide-react";
import imageCompression from "browser-image-compression";
import Button from "../components/Button";
import Input from "../components/Input";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AdmissionForm = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const urlCourseId = searchParams.get("courseId");
  const urlCourseName = searchParams.get("courseName");

  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    email: "",
    phoneNumber: "",
    cnic: "",
    courseSelection: urlCourseName || "",
    courseId: urlCourseId || "",
    address: "",
    dob: "",
    batchId: "",
    batchName: "",
    picture: null,
    picturePreview: null,
    qualification: "",
  });

  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [filteredBatches, setFilteredBatches] = useState([]);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [courseRes, batchRes] = await Promise.all([
          api.get("/courses"),
          api.get("/batches"),
        ]);
        setCourses(Array.isArray(courseRes.data) ? courseRes.data : []);
        setBatches(Array.isArray(batchRes.data) ? batchRes.data : []);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (formData.courseId) {
      const courseBatches = batches.filter(
        (b) =>
          b.courseId?._id === formData.courseId ||
          b.courseId === formData.courseId,
      );
      setFilteredBatches(courseBatches);
      if (
        formData.batchId &&
        !courseBatches.find((b) => b._id === formData.batchId)
      ) {
        setFormData((prev) => ({ ...prev, batchId: "", batchName: "" }));
      }
    }
  }, [formData.courseId, batches]);

  const formatCnic = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 13);
    const part1 = digits.slice(0, 5);
    const part2 = digits.slice(5, 12);
    const part3 = digits.slice(12, 13);
    return [part1, part2, part3].filter(Boolean).join("-");
  };

  const handleBatchChange = (batchId) => {
    const selectedBatch = batches.find((b) => b._id === batchId);
    setFormData((prev) => ({
      ...prev,
      batchName: selectedBatch ? selectedBatch.batchName : "",
      batchId,
    }));
  };

  const handleFileChange = async (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData((prev) => ({ ...prev, [`${type}Preview`]: reader.result }));
    };
    reader.readAsDataURL(file);

    try {
      const compressedFile = await imageCompression(file, {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 800,
      });
      setFormData((prev) => ({ ...prev, [type]: compressedFile }));
    } catch (error) {
      setFormData((prev) => ({ ...prev, [type]: file }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const formattedValue = name === "cnic" ? formatCnic(value) : value;
    if (name === "courseSelection") {
      const selectedCourse = courses.find((c) => c.title === formattedValue);
      setFormData((prev) => ({
        ...prev,
        courseSelection: formattedValue,
        courseId: selectedCourse ? selectedCourse._id : "",
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: formattedValue }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const newErrors = {};

    if (!formData.studentName) newErrors.studentName = "Full Name is required";
    if (!formData.fatherName)
      newErrors.fatherName = "Father's Name is required";
    if (!formData.phoneNumber)
      newErrors.phoneNumber = "Phone number is required";
    if (!formData.email) newErrors.email = "Email address is required";
    if (!formData.cnic) {
      newErrors.cnic = "CNIC number is required";
    } else if (!/^\d{5}-\d{7}-\d{1}$/.test(formData.cnic)) {
      newErrors.cnic = "CNIC format should be 00000-0000000-0";
    }
    if (!formData.dob) newErrors.dob = "Date of birth is required";
    if (!formData.qualification)
      newErrors.qualification = "Qualification is required";
    if (!formData.courseId)
      newErrors.courseSelection = "Course selection is required";
    if (!formData.batchId) newErrors.batchId = "Batch selection is required";
    if (!formData.picture) newErrors.picture = "Profile picture is required";
    if (!formData.address) newErrors.address = "Home address is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setLoading(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    try {
      const payload = new FormData();
      Object.keys(formData).forEach((key) => {
        if (
          !key.endsWith("Preview") &&
          formData[key] !== null &&
          formData[key] !== ""
        ) {
          payload.append(key, formData[key]);
        }
      });

      const response = await api.post("/students", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      navigate(`/challan/${response.data.challan._id}`, {
        state: response.data,
      });
    } catch (error) {
      alert(error.response?.data?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      <Navbar />

      <div className="flex-1 w-full pt-28 sm:pt-36 pb-20 px-4 sm:px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full text-center mb-10"
        >
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0f172a] mb-4 tracking-tight">
            Access <span className="text-indigo-600">Premium Tech</span>{" "}
            Education
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Fill out the enrollment form below. Please ensure all documentation
            is accurate for faster processing.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full bg-white rounded-4xl shadow-lg overflow-hidden border border-slate-100 flex flex-col"
        >
          <div className="bg-indigo-600 px-8 py-5 flex items-center gap-3">
            <Info className="w-5 h-5 text-indigo-200" />
            <p className="text-white font-bold text-sm">
              Admission Enrollment Portal
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-12 space-y-12">
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-100">
                  01
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Personal Information
                  </h2>
                  <p className="text-slate-400 text-xs uppercase tracking-[0.2em] font-bold">
                    Identity & Background
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                <Input
                  label="Full Name"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleChange}
                  icon={User}
                  placeholder="e.g. Ali Hassan"
                  error={errors.studentName}
                />
                <Input
                  label="Father's Name"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  icon={User}
                  placeholder="e.g. Muhammad Hassan"
                  error={errors.fatherName}
                />
                <Input
                  label="CNIC / B-Form"
                  name="cnic"
                  value={formData.cnic}
                  onChange={handleChange}
                  icon={IdCard}
                  placeholder="00000-0000000-0"
                  error={errors.cnic}
                />
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                    Qualification
                  </label>
                  <div className="relative">
                    <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500" />
                    <select
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      className={`w-full h-14 pl-12 pr-4 bg-slate-50 border rounded-2xl text-slate-800 outline-none focus:ring-4 focus:ring-indigo-100 appearance-none font-medium text-sm transition-all ${errors.qualification ? "border-red-300" : "border-slate-100"}`}
                    >
                      <option value="">Select Qualification</option>
                      <option>Matriculation</option>
                      <option>Intermediate</option>
                      <option>Bachelor</option>
                      <option>Master</option>
                      <option>PhD</option>
                    </select>
                  </div>
                  {errors.qualification && (
                    <p className="text-red-500 text-[10px] font-bold mt-1 ml-1">
                      {errors.qualification}
                    </p>
                  )}
                </div>
              </div>

              <div className="pt-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 block mb-3">
                  Formal Profile Picture
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-slate-50 rounded-[2rem] border border-slate-100 border-dashed">
                  <div className="relative w-28 h-28 rounded-2xl bg-white shadow-xl overflow-hidden flex items-center justify-center border border-slate-200">
                    {formData.picturePreview ? (
                      <img
                        src={formData.picturePreview}
                        className="w-full h-full object-cover"
                        alt="Profile"
                      />
                    ) : (
                      <Camera className="w-8 h-8 text-slate-300" />
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, "picture")}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h4 className="font-bold text-slate-700 text-sm">
                      Upload Photo
                    </h4>
                    <p className="text-slate-400 text-xs mt-1">
                      Formal background preferred. Max size 5MB.
                    </p>
                    {errors.picture && (
                      <p className="text-red-500 text-[10px] font-bold mt-2">
                        {errors.picture}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-xl shadow-lg shadow-amber-100">
                  02
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Contact Details
                  </h2>
                  <p className="text-slate-400 text-xs uppercase tracking-[0.2em] font-bold">
                    Communication & Location
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  icon={Mail}
                  placeholder="email@example.com"
                  error={errors.email}
                />
                <Input
                  label="Phone Number"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  icon={Phone}
                  placeholder="+92 XXX XXXXXXX"
                  error={errors.phoneNumber}
                />
                <Input
                  label="Date of Birth"
                  name="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  icon={Calendar}
                  error={errors.dob}
                />
                <Input
                  label="Home Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  icon={MapPin}
                  placeholder="Full street address, City"
                  error={errors.address}
                />
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-xl shadow-lg shadow-emerald-100">
                  03
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Program Selection
                  </h2>
                  <p className="text-slate-400 text-xs uppercase tracking-[0.2em] font-bold">
                    Academic Path & Timing
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                    Choose Your Course
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {courses.map((course) => (
                      <button
                        key={course._id}
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            courseId: course._id,
                            courseSelection: course.title,
                          }))
                        }
                        className={`p-4 rounded-2xl border-2 text-left transition-all ${formData.courseId === course._id ? "border-indigo-600 bg-indigo-50" : "border-slate-50 bg-slate-50 hover:bg-slate-100"}`}
                      >
                        <p
                          className={`font-bold text-sm ${formData.courseId === course._id ? "text-indigo-700" : "text-slate-700"}`}
                        >
                          {course.title}
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-bold">
                          {course.duration || "Short Course"}
                        </p>
                      </button>
                    ))}
                  </div>
                  {errors.courseSelection && (
                    <p className="text-red-500 text-[10px] font-bold mt-2 ml-1">
                      {errors.courseSelection}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5 pt-4">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                    Select Available Batch
                  </label>
                  <div className="grid gap-3">
                    {filteredBatches.length > 0 ? (
                      filteredBatches.map((batch) => (
                        <label
                          key={batch._id}
                          className={`flex items-center justify-between p-5 border-2 rounded-2xl cursor-pointer transition-all ${formData.batchId === batch._id ? "border-indigo-600 bg-indigo-50 shadow-md" : "border-slate-50 bg-slate-50 hover:bg-white hover:border-slate-200"}`}
                        >
                          <div className="flex items-center gap-4">
                            <input
                              type="radio"
                              name="batchId"
                              checked={formData.batchId === batch._id}
                              onChange={() => handleBatchChange(batch._id)}
                              className="w-5 h-5 accent-indigo-600"
                            />
                            <div>
                              <p className="font-bold text-slate-800 text-sm">
                                {batch.batchName}
                              </p>
                              <p className="text-xs text-slate-500">
                                Timing: {batch.schedule || "Regular"}
                              </p>
                            </div>
                          </div>
                          {formData.batchId === batch._id && (
                            <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                          )}
                        </label>
                      ))
                    ) : (
                      <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl text-slate-400 text-sm flex items-center justify-center gap-3">
                        <AlertCircle className="w-5 h-5 opacity-50" /> Please
                        select a course to view batches.
                      </div>
                    )}
                  </div>
                  {errors.batchId && (
                    <p className="text-red-500 text-[10px] font-bold mt-2 ml-1">
                      {errors.batchId}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-6">
              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full h-16 bg-indigo-600 text-white rounded-2xl font-black uppercase text-sm tracking-[0.3em] shadow-2xl shadow-indigo-200 hover:bg-[#0f172a] transition-all flex items-center justify-center gap-4 disabled:opacity-50"
              >
                {loading ? (
                  "Processing..."
                ) : (
                  <>
                    Submit Enrollment
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
              <p className="text-center text-[10px] text-slate-400 mt-6 uppercase font-bold tracking-widest flex items-center justify-center gap-2">
                <ShieldCheck className="w-3 h-3 text-emerald-500" /> Secure
                Encryption Active
              </p>
            </div>
          </form>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default AdmissionForm;
