import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Phone,
  Mail,
  IdCard,
  MapPin,
  BookOpen,
  GraduationCap,
  Send,
  Camera,
  Image as ImageIcon,
  ShieldCheck,
  Info,
  CheckCircle2,
  AlertCircle,
  Clock,
} from "lucide-react";
import imageCompression from "browser-image-compression";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Button from "../components/Button";
import Input from "../components/Input";
import api from "../utils/api";

const CourseApply = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    studentName: "",
    fatherName: "",
    email: "",
    phoneNumber: "",
    cnic: "",
    qualification: "",
    address: "",
    batchName: "",
    batchId: "",
    picture: null,
    picturePreview: null,
    dob: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [courseRes, batchRes] = await Promise.all([
          api.get(`/courses/${courseId}`),
          api.get("/batches"),
        ]);
        setCourse(courseRes.data);

        const courseBatches = batchRes.data.filter(
          (b) => b.courseId?._id === courseId || b.courseId === courseId,
        );
        setBatches(courseBatches);
      } catch (err) {
        console.error("Data not found", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [courseId]);

  const formatCnic = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 13);
    const part1 = digits.slice(0, 5);
    const part2 = digits.slice(5, 12);
    const part3 = digits.slice(12, 13);
    return [part1, part2, part3].filter(Boolean).join("-");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const formattedValue = name === "cnic" ? formatCnic(value) : value;
    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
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
      const options = {
        maxSizeMB: 0.5,
        maxWidthOrHeight: 800,
        useWebWorker: true,
      };
      const compressedFile = await imageCompression(file, options);
      setFormData((prev) => ({ ...prev, [type]: compressedFile }));
    } catch (error) {
      setFormData((prev) => ({ ...prev, [type]: file }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!formData.studentName) newErrors.studentName = "Full name is required";
    if (!formData.fatherName)
      newErrors.fatherName = "Father's name is required";
    if (!formData.email) newErrors.email = "Email address is required";
    if (!formData.phoneNumber)
      newErrors.phoneNumber = "Phone number is required";
    if (!formData.address) newErrors.address = "Home address is required";
    if (!formData.qualification)
      newErrors.qualification = "Qualification is required";
    if (!formData.batchId) newErrors.batchId = "Please select a batch";
    if (!formData.picture) newErrors.picture = "Profile picture is required";
    if (!formData.dob) newErrors.dob = "Date of birth is required";

    const cnicRegex = /^\d{5}-\d{7}-\d{1}$/;
    if (!formData.cnic) {
      newErrors.cnic = "CNIC number is required";
    } else if (!cnicRegex.test(formData.cnic)) {
      newErrors.cnic = "00000-0000000-0";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setSubmitting(true);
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
      payload.append("courseSelection", course.title);
      payload.append("courseId", course._id);

      const response = await api.post("/students", payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Redirect to challan generated
      navigate(`/challan/${response.data.challan._id}`, {
        state: response.data,
      });
    } catch (error) {
      alert("Error: " + (error.response?.data?.message || error.message));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading)
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

  if (!course)
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-6 text-center">
        <AlertCircle className="w-16 h-16 text-rose-500 mb-4" />
        <h2 className="text-2xl font-bold text-slate-800">Course Not Found</h2>
        <Button onClick={() => navigate("/courses")} className="mt-6">
          Explore Other Courses
        </Button>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col font-sans">
      <Navbar />

      <div className="flex-1 w-full pt-28 sm:pt-40 pb-20 px-4 sm:px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl w-full text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4 border border-indigo-100">
            Course Enrollment Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#0f172a] mb-4 tracking-tight">
            Apply for{" "}
            <span className="text-indigo-600 font-black">{course.title}</span>
          </h1>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Complete your application below to secure your seat.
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
              Course Specific Enrollment
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-12 space-y-16">
            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-2xl shadow-sm border border-indigo-100">
                  01
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Personal Identity
                  </h2>
                  <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                    Verification & Background
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-x-8 gap-y-8">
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
                  placeholder="Father Name"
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
                    Highest Qualification
                  </label>
                  <div className="relative">
                    <GraduationCap className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-500" />
                    <select
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      className={`w-full h-14 pl-12 pr-4 bg-slate-50 border rounded-2xl text-slate-800 outline-none focus:ring-4 focus:ring-indigo-100 focus:border-indigo-400 appearance-none font-medium text-sm transition-all ${errors.qualification ? "border-red-300" : "border-slate-100"}`}
                    >
                      <option value="">Choose Qualification</option>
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
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1 block mb-4">
                  Official Profile Photo
                </label>
                <div
                  className={`flex flex-col sm:flex-row items-center gap-8 p-8 rounded-4xl border-2 border-dashed transition-all ${errors.picture ? "bg-rose-50 border-rose-200" : "bg-slate-50 border-slate-200 hover:border-indigo-300"}`}
                >
                  <div className="relative w-32 h-32 rounded-3xl bg-white shadow-xl overflow-hidden flex items-center justify-center group ring-4 ring-white">
                    {formData.picturePreview ? (
                      <img
                        src={formData.picturePreview}
                        className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        alt="Preview"
                      />
                    ) : (
                      <div className="text-slate-300 flex flex-col items-center gap-1">
                        <Camera className="w-10 h-10" />
                      </div>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileChange(e, "picture")}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                  <div className="flex-1 text-center sm:text-left space-y-2">
                    <h4 className="font-bold text-slate-800">
                      Identity Verification Image
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
                      Formal photo required. Max size 5MB.
                    </p>
                    {errors.picture && (
                      <p className="text-rose-500 text-xs font-bold pt-1">
                        {errors.picture}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black text-2xl shadow-sm border border-amber-100">
                  02
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Contact Information
                  </h2>
                  <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                    Secure Delivery & Updates
                  </p>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-8">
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
                  label="Active Phone"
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
                  icon={Clock}
                  error={errors.dob}
                />
                <div className="md:col-span-2">
                  <Input
                    label="Residential Address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    icon={MapPin}
                    placeholder="Full street address, City"
                    error={errors.address}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-2xl shadow-sm border border-emerald-100">
                  03
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-800 tracking-tight">
                    Course Scheduling
                  </h2>
                  <p className="text-slate-400 text-[10px] uppercase tracking-[0.2em] font-bold">
                    Available Learning Slots
                  </p>
                </div>
              </div>

              {batches && batches.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {batches.map((batch) => (
                    <label
                      key={batch._id}
                      className={`relative flex items-center gap-6 p-6 border-2 rounded-[2rem] cursor-pointer transition-all duration-300 ${formData.batchId === batch._id ? "border-indigo-600 bg-indigo-50/50 shadow-xl shadow-indigo-100 ring-2 ring-indigo-600" : "border-slate-100 bg-slate-50/50 hover:bg-white hover:border-indigo-200"}`}
                    >
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${formData.batchId === batch._id ? "bg-indigo-600 text-white" : "bg-white text-slate-400"}`}
                      >
                        <Clock className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <p className="font-black text-slate-900 text-sm tracking-tight">
                          {batch.batchName}
                        </p>
                        <p className="text-slate-500 text-[10px] mt-1 font-bold uppercase tracking-widest">
                          {batch.schedule || "Regular Batch"}
                        </p>
                      </div>
                      <input
                        type="radio"
                        name="batchId"
                        checked={formData.batchId === batch._id}
                        onChange={() => handleBatchChange(batch._id)}
                        className="hidden"
                      />
                      {formData.batchId === batch._id && (
                        <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-indigo-600 border-4 border-white flex items-center justify-center text-white">
                          <CheckCircle2 className="w-4 h-4" />
                        </div>
                      )}
                    </label>
                  ))}
                </div>
              ) : (
                <div className="p-8 bg-amber-50 border border-amber-100 rounded-[2rem] text-sm flex flex-col items-center gap-2">
                  <AlertCircle className="w-6 h-6 text-amber-500" />
                  <p className="font-bold">No Active Batches Found</p>
                </div>
              )}
              {errors.batchId && (
                <p className="text-rose-500 text-xs font-bold mt-2 ml-1">
                  {errors.batchId}
                </p>
              )}
            </div>

            <div className="pt-4">
              <motion.button
                whileHover={{ scale: 1.01, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={submitting}
                className="w-full h-16 bg-indigo-600 text-white rounded-3xl font-black uppercase text-sm tracking-[0.4em] shadow-2xl shadow-indigo-200 hover:bg-slate-950 transition-all flex items-center justify-center gap-4 disabled:opacity-50"
              >
                {submitting ? (
                  "Processing..."
                ) : (
                  <>
                    Submit Application
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
              <p className="text-center text-[10px] text-slate-400 mt-6 uppercase font-bold tracking-widest flex items-center justify-center gap-2">
                <ShieldCheck className="w-3 h-3 text-emerald-500" /> Secure Data
                Transfer Active
              </p>
            </div>
          </form>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
};

export default CourseApply;
