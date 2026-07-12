import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { MailOpen, Heart, Sparkles } from "lucide-react";
import { WeddingData } from "../types";

interface CoverProps {
  data: WeddingData;
  onOpen: () => void;
}

export default function Cover({ data, onOpen }: CoverProps) {
  const targetDate = data.akad.dateObject;
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    const calculateTime = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      if (difference <= 0) {
        setIsCompleted(true);
        return;
      }
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };
    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100vh" }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-gold-50 text-gold-900 p-6 text-center select-none overflow-hidden"
    >
      {/* Decorative Golden Corner Ornaments */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-gold-300 rounded-tl-3xl m-4 pointer-events-none opacity-40"></div>
      <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-gold-300 rounded-tr-3xl m-4 pointer-events-none opacity-40"></div>
      <div className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-gold-300 rounded-bl-3xl m-4 pointer-events-none opacity-40"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-gold-300 rounded-br-3xl m-4 pointer-events-none opacity-40"></div>

      {/* Background Subtle Sparkle Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#e8d7ac_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none"></div>

      {/* Elegant Ambient Floating Sparkles/Leaves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              opacity: 0, 
              x: Math.random() * 100 + "%", 
              y: "110%",
              scale: Math.random() * 0.4 + 0.6 
            }}
            animate={{ 
              opacity: [0, 0.7, 0.7, 0],
              y: "-10%",
              x: [null, `${(Math.random() - 0.5) * 30}%`, `${(Math.random() - 0.5) * 50}%`]
            }}
            transition={{
              duration: Math.random() * 8 + 12,
              repeat: Infinity,
              delay: i * 2,
              ease: "linear"
            }}
            className="absolute text-gold-300/40"
            style={{ left: `${i * 12}%` }}
          >
            {i % 2 === 0 ? <Heart size={8} className="fill-gold-200/20 text-gold-300/30" /> : <span className="text-xs">✦</span>}
          </motion.div>
        ))}
      </div>

      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="mt-8 flex flex-col items-center"
      >
        <span className="text-sm tracking-[0.25em] text-gold-600 font-medium uppercase mb-1">
          Walimatul 'Ursy
        </span>
        <div className="h-[1px] w-24 bg-gold-300"></div>
      </motion.div>

      {/* Main Couple Display with Premium Arch Frame & Ornaments */}
      <div className="my-auto flex flex-col items-center relative py-6">
        {/* Elegant Arch Border Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="relative px-12 py-16 border border-gold-300/40 rounded-t-full rounded-b-none flex flex-col items-center justify-center max-w-sm mx-auto shadow-inner bg-white/10 backdrop-blur-xs"
        >
          {/* Top Leaf Accent */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-50 px-4 text-gold-500 flex items-center gap-1">
            <span className="text-xs text-gold-400">✦</span>
            <Heart size={12} className="fill-gold-300 text-gold-500 animate-pulse" />
            <span className="text-xs text-gold-400">✦</span>
          </div>

          {/* Left & Right Delicate Side Ornaments */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 flex items-center text-gold-400 gap-1">
            <div className="w-4 h-[1px] bg-gold-300"></div>
            <span className="text-[8px]">✦</span>
          </div>
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 flex items-center text-gold-400 gap-1">
            <span className="text-[8px]">✦</span>
            <div className="w-4 h-[1px] bg-gold-300"></div>
          </div>

          {/* Floater Wrapper for names */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            {/* Large Groom & Bride Names - Vertical cursive style */}
            <div className="flex flex-col items-center gap-1 md:gap-2">
              <span className="font-cursive text-5xl md:text-6xl lg:text-7xl text-gold-800 font-medium">
                {data.groom.nickname}
              </span>
              <span className="font-cursive text-3xl md:text-4xl text-gold-500 my-1">
                &
              </span>
              <span className="font-cursive text-5xl md:text-6xl lg:text-7xl text-gold-800 font-medium">
                {data.bride.nickname}
              </span>
            </div>

            {/* Reception Date Info inside the frame */}
            <div className="mt-5 flex flex-col items-center gap-0.5 text-center">
              <div className="h-[1px] w-12 bg-gold-300/60 my-2"></div>
              <p className="text-xs md:text-sm font-serif font-semibold tracking-wider text-gold-700">
                {data.resepsi.day}, {data.resepsi.dateStr}
              </p>
            </div>
          </motion.div>

          {/* Bottom Flourish Accent */}
          <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-gold-50 px-4 text-gold-500 flex items-center gap-1">
            <div className="h-[1px] w-8 bg-gold-200"></div>
            <Sparkles size={10} className="text-gold-400 animate-pulse" />
            <div className="h-[1px] w-8 bg-gold-200"></div>
          </div>
        </motion.div>
      </div>

      {/* Button and Countdown Info at the Bottom */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="mb-12 flex flex-col items-center gap-5"
      >
        {/* Minimalist Countdown Timer */}
        {!isCompleted && (
          <div className="flex items-center gap-3 text-gold-600 font-serif text-sm tracking-widest mb-1 select-none bg-white/20 px-4 py-2 rounded-full border border-gold-200/30">
            <div className="flex flex-col items-center">
              <span className="font-semibold text-sm text-gold-800">{String(timeLeft.days).padStart(2, '0')}</span>
              <span className="text-[7px] uppercase tracking-wider text-gold-500 font-sans">Hari</span>
            </div>
            <span className="text-gold-300 text-xs mb-2">:</span>
            <div className="flex flex-col items-center">
              <span className="font-semibold text-sm text-gold-800">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="text-[7px] uppercase tracking-wider text-gold-500 font-sans">Jam</span>
            </div>
            <span className="text-gold-300 text-xs mb-2">:</span>
            <div className="flex flex-col items-center">
              <span className="font-semibold text-sm text-gold-800">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="text-[7px] uppercase tracking-wider text-gold-500 font-sans">Menit</span>
            </div>
            <span className="text-gold-300 text-xs mb-2">:</span>
            <div className="flex flex-col items-center">
              <span className="font-semibold text-sm text-gold-800">{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="text-[7px] uppercase tracking-wider text-gold-500 font-sans">Detik</span>
            </div>
          </div>
        )}

        {/* Buka Undangan Button */}
        <motion.button
          onClick={onOpen}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="relative inline-flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white rounded-full font-sans font-medium text-sm tracking-widest uppercase shadow-lg shadow-gold-500/20 transition-all duration-300 cursor-pointer overflow-hidden group"
          id="btn-buka-undangan"
        >
          {/* Animated pulsing highlight effect */}
          <span className="absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full group-hover:animate-shine"></span>
          
          <MailOpen size={16} className="text-gold-100 group-hover:rotate-12 transition-transform duration-300" />
          <span>Buka Undangan</span>
        </motion.button>


      </motion.div>
    </motion.div>
  );
}
