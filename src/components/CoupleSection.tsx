import { motion } from "motion/react";
import { MapPin, Heart } from "lucide-react";
import { WeddingData } from "../types";

interface CoupleSectionProps {
  data: WeddingData;
}

export default function CoupleSection({ data }: CoupleSectionProps) {
  // Animation variant for staggered fading in
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="py-20 px-4 md:px-8 max-w-5xl mx-auto flex flex-col items-center bg-transparent select-none">
      {/* Quranic Verse Callout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1 }}
        className="w-full max-w-3xl text-center mb-20 px-6 py-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-gold-200 shadow-sm relative"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gold-50 px-4 py-1 border border-gold-200 rounded-full flex items-center gap-1.5 shadow-sm text-gold-600">
          <Heart size={14} className="fill-gold-500 text-gold-500" />
          <span className="font-serif text-xs italic">Kalam Illahi</span>
          <Heart size={14} className="fill-gold-500 text-gold-500" />
        </div>

        <p className="font-serif text-gold-800 text-base md:text-lg italic leading-relaxed mb-4 pt-2">
          "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir."
        </p>
        <p className="font-sans text-xs tracking-widest text-gold-500 uppercase font-semibold">
          — QS. Ar-Rum: 21 —
        </p>
      </motion.div>

      {/* Intro Greetings */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16 max-w-xl"
      >
        <h2 className="font-cursive text-2xl md:text-3xl text-gold-500 mb-3">Assalamu’alaikum Wr. Wb.</h2>
        <p className="font-sans text-sm text-gold-700 leading-relaxed">
          Dengan memohon rahmat dan ridho Allah SWT, kami mengharapkan kehadiran Bapak/Ibu/Saudara/i untuk menghadiri pernikahan putra-putri kami:
        </p>
      </motion.div>

      {/* The Couple Cards container (staggered animation) */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full"
      >
        {/* Mempelai Pria (Groom) */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center text-center p-6 bg-white/60 backdrop-blur-xs rounded-3xl border border-gold-100 shadow-sm hover:shadow-md transition-shadow duration-300 relative group"
        >
          {/* Picture Frame */}
          <div className="relative w-64 h-64 md:w-72 md:h-72 mb-8 rounded-2xl overflow-hidden shadow-lg p-2 bg-gradient-to-tr from-gold-300 to-gold-100">
            <div className="w-full h-full rounded-xl overflow-hidden relative bg-gold-50">
              <img
                src={data.groom.image}
                alt={data.groom.fullName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gold-950/20 to-transparent"></div>
            </div>
          </div>

          <span className="font-cursive text-5xl text-gold-500 mb-2">
            {data.groom.nickname}
          </span>
          <h3 className="font-serif text-2xl font-bold text-gold-900 tracking-wide mb-3">
            {data.groom.fullName}
          </h3>

          <div className="h-[1px] w-24 bg-gold-200 my-2"></div>

          <p className="font-serif text-base text-gold-800 font-semibold mb-4">
            {data.groom.parents.father} & {data.groom.parents.mother}
          </p>

          <div className="flex items-start gap-2 max-w-sm mt-2 text-gold-600">
            <MapPin size={16} className="text-gold-500 shrink-0 mt-0.5" />
            <p className="font-sans text-xs text-left leading-relaxed">
              Alamat: {data.groom.address}
            </p>
          </div>
        </motion.div>

        {/* Mempelai Wanita (Bride) */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col items-center text-center p-6 bg-white/60 backdrop-blur-xs rounded-3xl border border-gold-100 shadow-sm hover:shadow-md transition-shadow duration-300 relative group"
        >
          {/* Picture Frame */}
          <div className="relative w-64 h-64 md:w-72 md:h-72 mb-8 rounded-2xl overflow-hidden shadow-lg p-2 bg-gradient-to-tr from-gold-300 to-gold-100">
            <div className="w-full h-full rounded-xl overflow-hidden relative bg-gold-50">
              <img
                src={data.bride.image}
                alt={data.bride.fullName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gold-950/20 to-transparent"></div>
            </div>
          </div>

          <span className="font-cursive text-5xl text-gold-500 mb-2">
            {data.bride.nickname}
          </span>
          <h3 className="font-serif text-2xl font-bold text-gold-900 tracking-wide mb-3">
            {data.bride.fullName}
          </h3>

          <div className="h-[1px] w-24 bg-gold-200 my-2"></div>

          <p className="font-serif text-base text-gold-800 font-semibold mb-4">
            {data.bride.parents.father} & {data.bride.parents.mother}
          </p>

          <div className="flex items-start gap-2 max-w-sm mt-2 text-gold-600">
            <MapPin size={16} className="text-gold-500 shrink-0 mt-0.5" />
            <p className="font-sans text-xs text-left leading-relaxed">
              Alamat: {data.bride.address}
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Elegant Interlocking Rings or Infinity Hearts Accent */}
      <div className="flex items-center gap-2 mt-16 text-gold-300">
        <div className="h-[1px] w-12 bg-gold-200"></div>
        <Heart size={16} className="text-gold-400 fill-gold-100" />
        <Heart size={20} className="text-gold-500 fill-gold-200 -mx-1" />
        <Heart size={16} className="text-gold-400 fill-gold-100" />
        <div className="h-[1px] w-12 bg-gold-200"></div>
      </div>
    </section>
  );
}
