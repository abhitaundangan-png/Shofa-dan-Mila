import { motion } from "motion/react";
import { CalendarDays, Clock, MapPin, Heart, Sparkles } from "lucide-react";
import { WeddingData } from "../types";
import Countdown from "./Countdown";

interface EventSectionProps {
  data: WeddingData;
}

export default function EventSection({ data }: EventSectionProps) {
  // Let's use the Akad Nikah as the primary countdown target, 
  // and Resepsi as the fallback when Akad is passed
  const countdownTarget = data.resepsi.dateObject;

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent to-gold-50/40 relative select-none">
      {/* Decorative Ornaments */}
      <div className="absolute top-0 inset-x-0 flex justify-center opacity-30 pointer-events-none">
        <div className="w-1 bg-gradient-to-b from-gold-300 to-transparent h-24"></div>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-gold-900 tracking-wide">
            Waktu & Tempat Acara
          </h2>
        </motion.div>

        {/* Countdown Timer Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-lg p-6 rounded-3xl bg-white border border-gold-200/80 shadow-md text-center mb-16 relative overflow-hidden"
        >
          {/* Subtle gold line accent */}
          <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-gold-300 via-gold-500 to-gold-300"></div>
          
          <h3 className="font-serif text-lg font-bold text-gold-800 tracking-wide mb-1">
            Menghitung Hari Acara
          </h3>
          <p className="text-xs text-gold-500 mb-4 font-sans uppercase tracking-widest font-semibold">
            Rabu, 23 September 2026
          </p>
          
          <Countdown targetDate={countdownTarget} />
        </motion.div>

        {/* Event Schedule Cards (Akad & Resepsi) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          {/* Akad Nikah Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white/80 backdrop-blur-xs rounded-3xl p-8 border border-gold-200 shadow-sm relative group overflow-hidden"
          >
            {/* Elegant corner ornament */}
            <div className="absolute -top-6 -right-6 w-16 h-16 border-b border-l border-gold-200 rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-300"></div>
            
            <div className="w-12 h-12 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-500 mb-6 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
              <Heart size={20} className="fill-transparent group-hover:fill-white" />
            </div>

            <h3 className="font-serif text-2xl font-bold text-gold-900 tracking-wide mb-1">
              {data.akad.title}
            </h3>
            <p className="text-xs font-sans font-semibold tracking-widest text-gold-500 uppercase mb-6">
              Ijab Kabul Suci
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gold-800">
                <CalendarDays size={18} className="text-gold-500 shrink-0" />
                <span className="font-serif text-base font-semibold">
                  {data.akad.day}, {data.akad.dateStr}
                </span>
              </div>

              <div className="flex items-center gap-3 text-gold-800">
                <Clock size={18} className="text-gold-500 shrink-0" />
                <span className="font-sans text-sm font-medium">
                  {data.akad.timeStr}
                </span>
              </div>

              <div className="flex items-start gap-3 text-gold-700 pt-2 border-t border-gold-100 mt-2">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <div className="font-sans text-xs text-left leading-relaxed">
                  <p className="font-bold text-gold-800 mb-0.5">Lokasi Acara:</p>
                  <p className="font-medium text-gold-900">{data.akad.location}</p>
                  <p className="text-gold-500 mt-1">Dk. Kauman RT.02 RW.03, Gebang, Bonang, Demak</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Resepsi Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-white/80 backdrop-blur-xs rounded-3xl p-8 border border-gold-200 shadow-sm relative group overflow-hidden"
          >
            {/* Elegant corner ornament */}
            <div className="absolute -top-6 -right-6 w-16 h-16 border-b border-l border-gold-200 rounded-bl-full opacity-50 group-hover:scale-110 transition-transform duration-300"></div>

            <div className="w-12 h-12 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-500 mb-6 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300">
              <CalendarDays size={20} />
            </div>

            <h3 className="font-serif text-2xl font-bold text-gold-900 tracking-wide mb-1">
              {data.resepsi.title}
            </h3>
            <p className="text-xs font-sans font-semibold tracking-widest text-gold-500 uppercase mb-6">
              Walimah Syukuran & Tamu
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-gold-800">
                <CalendarDays size={18} className="text-gold-500 shrink-0" />
                <span className="font-serif text-base font-semibold">
                  {data.resepsi.day}, {data.resepsi.dateStr}
                </span>
              </div>

              <div className="flex items-center gap-3 text-gold-800">
                <Clock size={18} className="text-gold-500 shrink-0" />
                <span className="font-sans text-sm font-medium">
                  {data.resepsi.timeStr}
                </span>
              </div>

              <div className="flex items-start gap-3 text-gold-700 pt-2 border-t border-gold-100 mt-2">
                <MapPin size={18} className="text-gold-500 shrink-0 mt-0.5" />
                <div className="font-sans text-xs text-left leading-relaxed">
                  <p className="font-bold text-gold-800 mb-0.5">Lokasi Acara:</p>
                  <p className="font-medium text-gold-900">{data.resepsi.location}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
