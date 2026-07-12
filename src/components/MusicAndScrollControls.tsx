import { motion } from "motion/react";
import { Music, Volume2, VolumeX, Play, Pause } from "lucide-react";

interface MusicAndScrollControlsProps {
  isMuted: boolean;
  onToggleMute: () => void;
  isScrolling: boolean;
  onToggleScroll: () => void;
  scrollSpeed: number;
  onCycleSpeed: () => void;
  isVisible: boolean;
}

export default function MusicAndScrollControls({
  isMuted,
  onToggleMute,
  isScrolling,
  onToggleScroll,
  scrollSpeed,
  onCycleSpeed,
  isVisible,
}: MusicAndScrollControlsProps) {
  
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={{ y: isVisible ? 0 : 80, opacity: isVisible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 25 }}
      className="fixed bottom-28 right-6 z-40 flex flex-col items-center gap-2 select-none pointer-events-none"
    >
      {/* Main Interactive Floating Control Bar */}
      <div className="flex flex-col items-center gap-2 p-1.5 rounded-xl bg-white/40 hover:bg-white/60 backdrop-blur-md border border-gold-200/40 shadow-md relative transition-all duration-300 pointer-events-auto">
        {/* Play/Pause Auto-Scroll Button */}
        <motion.button
          onClick={onToggleScroll}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer relative transition-all duration-300 ${
            isScrolling
              ? "bg-gold-500/30 hover:bg-gold-500/40 text-gold-900 border-gold-500/40"
              : "bg-white/20 hover:bg-white/40 text-gold-700 border-gold-200/30"
          }`}
          title={isScrolling ? "Jeda Gulir Otomatis" : "Mulai Gulir Otomatis"}
          id="btn-toggle-scroll"
        >
          {isScrolling ? (
            <>
              {/* Pulsing indicator loop */}
              <span className="absolute -inset-0.5 rounded-lg border border-gold-500/30 animate-ping opacity-20"></span>
              <Pause size={14} />
            </>
          ) : (
            <Play size={14} className="ml-0.5" />
          )}
        </motion.button>

        {/* Separator */}
        <div className="h-[1px] w-6 bg-gold-200/40"></div>

        {/* Music Disk Toggle Button */}
        <motion.button
          onClick={onToggleMute}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-8 h-8 rounded-lg flex items-center justify-center border cursor-pointer relative transition-all duration-300 ${
            !isMuted
              ? "bg-gold-600/30 hover:bg-gold-600/40 text-gold-900 border-gold-500/40"
              : "bg-white/20 hover:bg-white/40 text-gold-400 border-gold-200/30"
          }`}
          title={isMuted ? "Mainkan Musik" : "Senyapkan Musik"}
          id="btn-toggle-music"
        >
          {!isMuted ? (
            <div className="relative flex items-center justify-center">
              {/* Rotating music disk visual */}
              <Music size={14} className="animate-spin-slow" />
              <Volume2 size={8} className="absolute -top-1.5 -right-1.5 text-gold-600" />
            </div>
          ) : (
            <div className="relative flex items-center justify-center">
              <Music size={14} className="opacity-50" />
              <VolumeX size={10} className="absolute -bottom-1.5 -right-1.5 text-red-500" />
            </div>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
}
