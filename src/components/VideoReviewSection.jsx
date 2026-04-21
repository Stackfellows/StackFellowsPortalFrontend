import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";

const videos = [
  {
    src: "/review.mp4",
    tag: "Alumni Review",
    name: "Aqsa Jabeen",
    course: "MERN Stack",
    color: "from-indigo-600 to-purple-600",
    border: "border-indigo-100",
  },
  {
    src: "/review01.mp4",
    tag: "Alumni Review",
    name: "Saira Khan",
    course: "Web Development",
    color: "from-purple-600 to-pink-500",
    border: "border-purple-100",
  },
];

const VideoCard = ({ video, index }) => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
    } else {
      videoRef.current.play();
    }
    setPlaying(!playing);
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex-1 min-w-0 group"
    >
      <div
        className={`relative rounded-2xl overflow-hidden border ${video.border} shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_12px_40px_rgba(99,102,241,0.12)] transition-all duration-500 cursor-pointer bg-black`}
        style={{ aspectRatio: "9/16" }}
        onClick={togglePlay}
      >
        {/* Video */}
        <video
          ref={videoRef}
          src={video.src}
          className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-[1.02]"
          style={{ objectFit: "cover", objectPosition: "center top" }}
          loop
          playsInline
          onEnded={() => setPlaying(false)}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/20" />

        {/* Top Watermark Cover */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black/90 to-transparent z-10" />

        {/* Bottom Watermark Cover */}
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-black/90 to-transparent z-10" />

        {/* Top tag + mute */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${video.color} shadow-lg`}>
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span className="text-white text-[9px] font-black uppercase tracking-widest">{video.tag}</span>
          </div>
          <button
            onClick={toggleMute}
            className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Center Play/Pause */}
        <div className={`absolute inset-0 flex items-center justify-center z-10 transition-all duration-300 ${playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"}`}>
          <div className={`w-14 h-14 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center shadow-2xl transform transition-all duration-300 group-hover:scale-110 group-hover:bg-white/30`}>
            {playing
              ? <Pause className="w-5 h-5 text-white fill-white" />
              : <Play className="w-5 h-5 text-white fill-white ml-0.5" />
            }
          </div>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
          <div className={`h-0.5 w-8 rounded-full bg-gradient-to-r ${video.color} mb-3`} />
          <p className="text-white font-bold text-sm tracking-tight">{video.name}</p>
          <p className={`text-[10px] font-black uppercase tracking-widest bg-gradient-to-r ${video.color} bg-clip-text text-transparent`}>{video.course}</p>
        </div>

        {/* Top line accent */}
        <div className={`absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r ${video.color} z-10`} />
      </div>
    </motion.div>
  );
};

const VideoReviewSection = () => {
  return (
    <section className="py-12 sm:py-16 bg-white relative overflow-hidden border-t border-slate-100">
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.5" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div>
            <span className="text-indigo-600 font-bold uppercase tracking-[0.3em] text-[9px] mb-2 block">
              Student Stories
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tighter leading-tight">
              HEAR IT FROM <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                THEM.
              </span>
            </h2>
          </div>
          <p className="text-slate-500 text-sm sm:text-base font-medium leading-relaxed max-w-xs sm:max-w-sm">
            Real students share how Stack Fellows transformed their careers and opened global opportunities.
          </p>
        </motion.div>

        {/* Video Cards — side by side, compact portrait style */}
        <div className="grid grid-cols-2 gap-4 sm:gap-6 max-w-xl sm:max-w-2xl mx-auto">
          {videos.map((video, i) => (
            <VideoCard key={i} video={video} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoReviewSection;
