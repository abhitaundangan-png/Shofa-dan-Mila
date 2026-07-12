import { motion } from "motion/react";
import { MapPin, Navigation, Compass } from "lucide-react";
import { WeddingData } from "../types";

interface MapSectionProps {
  data: WeddingData;
}

export default function MapSection({ data }: MapSectionProps) {
  return (
    <section className="py-20 px-4 max-w-5xl mx-auto flex flex-col items-center select-none">
      {/* Container Card */}
      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="w-full max-w-3xl bg-white rounded-3xl p-6 sm:p-8 border border-gold-200/80 shadow-md flex flex-col items-center text-center relative overflow-hidden"
      >
        {/* Subtle decorative grid background inside card */}
        <div className="absolute inset-0 bg-[radial-gradient(#d6b877_0.7px,transparent_0.7px)] [background-size:24px_24px] opacity-10 pointer-events-none"></div>

        {/* Decorative compass icon */}
        <div className="w-12 h-12 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-500 mb-6 relative">
          <Compass size={22} className="animate-spin-slow text-gold-500" />
        </div>

        <h3 className="font-serif text-2xl md:text-3xl font-bold text-gold-900 tracking-wide mb-2">
          Peta Lokasi
        </h3>
        <p className="text-xs sm:text-sm text-gold-700 font-sans tracking-wide mb-6 flex items-center justify-center gap-1.5 max-w-xl">
          <MapPin size={16} className="text-gold-500 shrink-0" />
          <span>{data.map.address}</span>
        </p>

        {/* Embedded Iframe Map Container */}
        <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-gold-200 shadow-inner relative mb-8 bg-gold-50/20 group">
          {/* Subtle frame borders */}
          <div className="absolute inset-2 border border-dashed border-gold-300/30 rounded-xl pointer-events-none z-10 group-hover:border-gold-300/60 transition-colors duration-300"></div>

          <iframe
            title="Peta Lokasi Pernikahan"
            src={data.map.iframeUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full grayscale-[15%] contrast-[110%] relative z-0"
          ></iframe>
        </div>

        {/* Open in Google Maps Button */}
        <motion.a
          href={data.map.url}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-white rounded-full font-sans font-medium text-sm tracking-widest uppercase shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer"
          id="btn-peta-navigasi"
        >
          <Navigation size={16} className="text-gold-100 fill-white/10" />
          <span>Buka di Google Maps</span>
        </motion.a>

        <p className="text-[10px] text-gold-400 font-sans tracking-wide mt-4">
          *Ketuk tombol di atas untuk mendapatkan rute navigasi GPS langsung melalui aplikasi Google Maps.
        </p>
      </motion.div>
    </section>
  );
}
