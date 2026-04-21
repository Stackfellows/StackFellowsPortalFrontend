import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { cn } from "../utils/cn";

const feedbacks = [
  {
    name: "Zaid Ahmed",
    course: "MERN Stack Development",
    text: "The MERN stack course here is exceptionally structured. The mentor's deep dive into Node.js and MongoDB helped me build scalable backends with confidence."
  },
  {
    name: "Saira Khan",
    course: "Web Development",
    text: "Building complex layouts from scratch in the HTML/CSS module was a breakthrough. I now understand responsive design better than any online tutorial taught me."
  },
  {
    name: "Bilal Sheikh",
    course: "MERN Stack Internship",
    text: "My internship as a frontend developer gave me the confidence to work on real projects. React hooks and state management are now second nature to me."
  },
  {
    name: "Amna Batool",
    course: "Full Stack Development",
    text: "I loved the focus on clean code and project structure. The MERN stack modules are very intensive but absolutely worth the effort for career growth."
  },
  {
    name: "Hamza Ali",
    course: "Web Development",
    text: "Highly professional environment. Learning from industry experts who know exactly what top tech companies are looking for was a game-changer."
  },
  {
    name: "Zeeshan Malik",
    course: "MERN Stack",
    text: "The modules on Express and JWT authentication were excellent. I can now build secure, production-ready applications independently."
  },
  {
    name: "Hina Javed",
    course: "Frontend Development",
    text: "Mastering Tailwind CSS and React became seamless with the guidance here. The curriculum perfectly balances UI/UX principles with technical coding."
  },
  {
    name: "Omer Farooq",
    course: "Web Development Internship",
    text: "The internship program bridged the gap between my university degree and the professional world. I feel fully prepared for the global job market."
  },
  {
    name: "Laiba Noor",
    course: "HTML/CSS Specialization",
    text: "Mastered CSS Grid and Flexbox through challenging real-world projects. The attention to detail in semantic HTML is what sets this place apart."
  },
  {
    name: "Muhammad Anas",
    course: "MERN Stack",
    text: "The capstone project—a real-world e-commerce site—helped me land my first job. The mentors ensure you build portfolio-worthy software."
  },
  {
    name: "Sana Rizwan",
    course: "Frontend Development",
    text: "Focusing on React performance and lazy loading was eye-opening. They don't just teach syntax; they teach you how to build optimized software."
  },
  {
    name: "Faisal Raza",
    course: "Web Development",
    text: "The collaborative environment at Stack Fellows is amazing. Group projects helped me learn teamwork and Git workflows in a professional setting."
  },
  {
    name: "Maryam Siddiqui",
    course: "MERN Stack Internship",
    text: "I learned how to manage professional version control and codebase maintenance. These are the crucial skills I was missing in my self-learning journey."
  },
  {
    name: "Saad Rafique",
    course: "Backend Engineering",
    text: "Database modeling and optimization in MongoDB were explained brilliantly. It's about building efficient systems, not just simple CRUD apps."
  },
  {
    name: "Rabia Basri",
    course: "Web Development",
    text: "The course content is always updated with modern trends. I feel very confident in my coding abilities after this comprehensive training."
  },
  {
    name: "Ali Haider",
    course: "HTML/CSS Specialization",
    text: "The emphasis on accessibility and semantic HTML was something unique. Great place to learn the core foundations of the modern web."
  },
  {
    name: "Tayyaba Shah",
    course: "MERN Stack",
    text: "Using Redux Toolkit and Context API in real projects was a breakthrough. The hands-on sessions are the best part of the whole experience."
  },
  {
    name: "Kashif Mahmood",
    course: "Frontend Internship",
    text: "Detailed reviews on my code helped me improve my quality and follow industry standards from day one. Invaluable feedback from experts."
  },
  {
    name: "Aisha Tanveer",
    course: "Web Development",
    text: "More than just a course, it’s a community. I received lifelong guidance on interview prep and building a strong professional network."
  },
  {
    name: "Usama Khalid",
    course: "MERN Stack Development",
    text: "From basic JavaScript to advanced MERN applications, the journey was incredible. Instructors are always there to solve your technical hurdles."
  }
];

const FeedbackMarquee = () => {
  const [index, setIndex] = useState(0);

  const next = () => {
    setIndex((prev) => (prev + 1) % feedbacks.length);
  };

  const prev = () => {
    setIndex((prev) => (prev - 1 + feedbacks.length) % feedbacks.length);
  };

  return (
    <section className="relative py-24 sm:py-32 bg-white flex flex-col justify-center overflow-hidden border-y border-slate-100 min-h-fit">
      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="flex flex-col items-center text-center mb-8">
          <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-[10px] mb-2 block">Student Success</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tighter">VOICES OF <span className="text-indigo-600">STACK FELLOWS.</span></h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="bg-slate-50 rounded-[2.5rem] p-8 sm:p-12 relative border border-slate-200 shadow-sm"
            >
              <div className="absolute top-8 right-8 text-slate-200">
                <Quote className="w-12 h-12" />
              </div>
              
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <p className="text-slate-600 text-base sm:text-lg font-medium leading-relaxed italic mb-8 sm:mb-10 min-h-[4rem]">
                    "{feedbacks[index].text}"
                  </p>
                </div>
                
                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="text-slate-900 font-extrabold text-base tracking-tight">{feedbacks[index].name}</h4>
                    <p className="text-indigo-600 text-[10px] font-bold uppercase tracking-widest">{feedbacks[index].course}</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={prev}
                      className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button 
                      onClick={next}
                      className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-1.5 mt-8">
            {feedbacks.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={cn(
                  "h-1 rounded-full transition-all duration-300",
                  index === i ? "w-8 bg-indigo-600" : "w-2 bg-slate-200"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeedbackMarquee;
