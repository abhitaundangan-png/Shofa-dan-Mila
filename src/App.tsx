import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import { weddingData, backgroundMusicUrl } from "./data";
import Cover from "./components/Cover";
import CoupleSection from "./components/CoupleSection";
import EventSection from "./components/EventSection";
import MapSection from "./components/MapSection";
import MusicAndScrollControls from "./components/MusicAndScrollControls";
import BottomNavigation from "./components/BottomNavigation";

export default function App() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isScrolling, setIsScrolling] = useState<boolean>(false);
  const [scrollSpeed, setScrollSpeed] = useState<number>(0.6); // pixels per frame
  const [isControlsVisible, setIsControlsVisible] = useState<boolean>(true);
  const [activeSection, setActiveSection] = useState<string>("home");

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Triggered when user clicks "Buka Undangan"
  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsScrolling(true);
    
    // Play audio once user interacts
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.play().catch((err) => {
        console.warn("Autoplay was blocked or audio failed:", err);
      });
    }
  };

  // Sync mute state with actual HTML audio element
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
      if (!isMuted && isOpen) {
        audioRef.current.play().catch((err) => {
          console.warn("Failed to resume audio play:", err);
        });
      } else if (isMuted) {
        audioRef.current.pause();
      }
    }
  }, [isMuted, isOpen]);

  // Smooth Auto-Scrolling engine using 60fps requestAnimationFrame
  useEffect(() => {
    if (!isOpen || !isScrolling) return;

    let animationFrameId: number;
    
    const performScroll = () => {
      window.scrollBy(0, scrollSpeed);
      
      const currentScroll = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      
      // Stop automatically when reaching the bottom
      if (currentScroll >= maxScroll - 2) {
        setIsScrolling(false);
        return;
      }
      
      animationFrameId = requestAnimationFrame(performScroll);
    };

    animationFrameId = requestAnimationFrame(performScroll);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [isOpen, isScrolling, scrollSpeed]);

  // Detect manual user scrolling or interaction to automatically stop auto-scrolling
  useEffect(() => {
    if (!isOpen || !isScrolling) return;

    const handleManualScroll = () => {
      setIsScrolling(false);
    };

    // User scrolling via mouse wheel
    window.addEventListener("wheel", handleManualScroll, { passive: true });
    // User scrolling via touch gestures (mobile)
    window.addEventListener("touchmove", handleManualScroll, { passive: true });
    
    // User scrolling via keyboard keys
    const handleKeyDown = (e: KeyboardEvent) => {
      const scrollKeys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Space", " ", "Home", "End"];
      if (scrollKeys.includes(e.key) || scrollKeys.includes(e.code)) {
        setIsScrolling(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleManualScroll);
      window.removeEventListener("touchmove", handleManualScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isScrolling]);

  // Cycle speed between 0.6px, 1.2px, and 1.8px per frame
  const handleCycleSpeed = () => {
    setScrollSpeed((prev) => {
      if (prev === 0.6) return 1.2; // 2x
      if (prev === 1.2) return 1.8; // 3x
      return 0.6; // 1x
    });
  };

  // Automatic idle-based show/hide controls (hide after 3 seconds of inactivity)
  useEffect(() => {
    if (!isOpen) return;

    let timeoutId: any;

    const showControlsAndResetTimer = () => {
      setIsControlsVisible(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsControlsVisible(false);
      }, 3000);
    };

    // Initial timer
    timeoutId = setTimeout(() => {
      setIsControlsVisible(false);
    }, 3000);

    const events = ["scroll", "mousemove", "touchstart", "click", "keydown", "wheel", "touchmove"];
    events.forEach((event) => {
      window.addEventListener(event, showControlsAndResetTimer, { passive: true });
    });

    return () => {
      clearTimeout(timeoutId);
      events.forEach((event) => {
        window.removeEventListener(event, showControlsAndResetTimer);
      });
    };
  }, [isOpen]);

  // Active Section detection on scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleScrollDetect = () => {
      const sections = ["section-home", "section-couple", "section-event", "section-map"];
      let current = "home";

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the top of the section is near or above the middle of the viewport
          if (rect.top <= window.innerHeight / 2) {
            current = sectionId.replace("section-", "");
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScrollDetect, { passive: true });
    return () => window.removeEventListener("scroll", handleScrollDetect);
  }, [isOpen]);

  // Scroll to section handler
  const handleNavigate = (sectionId: string) => {
    const targetElement = document.getElementById(sectionId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gold-50 text-gold-900 font-sans relative overflow-x-hidden selection:bg-gold-200 selection:text-gold-900">
      
      {/* Background Audio Node */}
      <audio
        ref={audioRef}
        src={backgroundMusicUrl}
        loop
        preload="auto"
        className="hidden"
      />

      {/* Full-Screen Cover Screen Overlay */}
      <AnimatePresence>
        {!isOpen && (
          <Cover data={weddingData} onOpen={handleOpenInvitation} />
        )}
      </AnimatePresence>

      {/* Main Wedding Invitation Content (displayed after Cover is unlocked) */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex flex-col w-full"
        >
          {/* Subtle floral pattern overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#d6b877_0.5px,transparent_0.5px)] [background-size:20px_20px] opacity-10 pointer-events-none z-0"></div>

          {/* Floating Controls Bar (Bottom Corner) */}
          <MusicAndScrollControls
            isMuted={isMuted}
            onToggleMute={() => setIsMuted(!isMuted)}
            isScrolling={isScrolling}
            onToggleScroll={() => setIsScrolling(!isScrolling)}
            scrollSpeed={scrollSpeed}
            onCycleSpeed={handleCycleSpeed}
            isVisible={isControlsVisible}
          />

          {/* Floating Bottom Navigation Bar */}
          <BottomNavigation
            activeSection={activeSection}
            isVisible={isControlsVisible}
            onNavigate={handleNavigate}
          />

          {/* 1. MAIN HERO/GREETING SECTION */}
          <header id="section-home" className="min-h-screen flex flex-col justify-center items-center p-6 text-center relative overflow-hidden bg-gradient-to-b from-gold-100/60 to-transparent">
            {/* Subtle floating gold particle decor */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-10 left-10 w-4 h-4 bg-gold-300 rounded-full blur-xs opacity-40 animate-pulse"></div>
              <div className="absolute bottom-20 right-10 w-6 h-6 bg-gold-200 rounded-full blur-xs opacity-30 animate-pulse delay-500"></div>
              <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-gold-400 rounded-full blur-xs opacity-25 animate-pulse delay-1000"></div>
            </div>

            {/* Floral/Classic Frame Borders */}
            <div className="absolute inset-6 md:inset-12 border border-gold-300/40 rounded-3xl pointer-events-none flex items-center justify-center">
              <div className="absolute inset-1.5 border border-dashed border-gold-200/50 rounded-2xl"></div>
            </div>

            {/* Monogram logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="z-10 mb-6"
            >
              <div className="flex items-center justify-center gap-1.5 text-gold-500 mb-2">
                <Sparkles size={14} />
                <span className="text-xs uppercase tracking-[0.3em] font-medium">The Wedding of</span>
                <Sparkles size={14} />
              </div>
              <h2 className="font-cursive text-6xl md:text-7xl lg:text-8xl text-gold-500 my-4 select-none">
                Shofa & Mila
              </h2>
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="h-[1px] w-12 bg-gold-300"></div>
                <Heart size={14} className="text-gold-500 fill-gold-500" />
                <div className="h-[1px] w-12 bg-gold-300"></div>
              </div>
            </motion.div>

            {/* Invitation Target Greeting */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="z-10 mt-8 max-w-sm px-4"
            >
              <p className="text-xs text-gold-500 uppercase tracking-widest font-sans font-semibold mb-1">
                Yth. Bapak/Ibu/Saudara/i,
              </p>
              <h3 className="font-serif text-xl font-bold text-gold-900 tracking-wide mb-4">
                Tamu Undangan Yang Terhormat
              </h3>
              <p className="text-xs text-gold-600 font-sans leading-relaxed">
                Kami mengundang Anda untuk bergabung bersama kami menyaksikan ikrar suci pernikahan dan berbagi kebahagiaan di hari istimewa kami.
              </p>
            </motion.div>

            {/* Animated Chevron Down to show scroll */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 opacity-60">
              <span className="text-[10px] tracking-widest text-gold-500 uppercase font-sans font-semibold animate-pulse">
                Gulir ke Bawah
              </span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                className="w-1.5 h-1.5 border-b-2 border-r-2 border-gold-500 rotate-45"
              ></motion.div>
            </div>
          </header>

          {/* 2. THE COUPLE SECTION */}
          <div id="section-couple" className="relative z-10 bg-white/40">
            <CoupleSection data={weddingData} />
          </div>

          {/* 3. EVENT TIMES & COUNTDOWN SECTION */}
          <div id="section-event" className="relative z-10 bg-gradient-to-b from-white/20 to-gold-100/20">
            <EventSection data={weddingData} />
          </div>

          {/* 4. MAPS / DIRECTION SECTION */}
          <div id="section-map" className="relative z-10">
            <MapSection data={weddingData} />
          </div>

          {/* 5. ELEGANT CLOSING & THANKS (FOOTER) */}
          <footer className="py-24 px-6 text-center relative overflow-hidden bg-gradient-to-t from-gold-100/80 to-transparent select-none z-10 border-t border-gold-200/30">
            {/* Background sparkle ornament */}
            <div className="absolute inset-0 bg-[radial-gradient(#e8d7ac_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none"></div>

            <div className="max-w-xl mx-auto flex flex-col items-center gap-8 relative z-10">
              
              {/* Elegant divider */}
              <div className="flex items-center justify-center gap-1.5 text-gold-400">
                <div className="h-[1px] w-12 bg-gold-300"></div>
                <Heart size={16} className="text-gold-500 fill-gold-200" />
                <div className="h-[1px] w-12 bg-gold-300"></div>
              </div>

              {/* Thank you paragraph */}
              <p className="font-sans text-sm text-gold-800 leading-relaxed max-w-md">
                Merupakan suatu kehormatan dan kebahagiaan yang sangat besar bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu bagi kedua mempelai.
              </p>

              <div className="space-y-2 mt-4">
                <p className="font-cursive text-xl md:text-2xl text-gold-500">
                  Wassalamu'alaikum Wr. Wb.
                </p>
                <p className="font-sans text-xs text-gold-600 font-semibold uppercase tracking-widest mt-1">
                  — Jazaakumullaahu Khairan —
                </p>
              </div>

              {/* Family Signature */}
              <div className="mt-8 flex flex-col items-center">
                <p className="text-xs text-gold-500 font-sans tracking-widest uppercase font-semibold mb-1">
                  Kami yang berbahagia,
                </p>
                <p className="font-serif text-lg font-bold text-gold-900 tracking-wide">
                  Keluarga Besar Shofa & Mila
                </p>
                <h4 className="font-cursive text-5xl text-gold-500 mt-4 leading-none select-none">
                  Shofa & Mila
                </h4>
              </div>

              <div className="h-[1px] w-24 bg-gold-200 mt-12"></div>
              
              {/* Tiny copyright/credit */}
              <div className="mt-2 text-center text-[10px] text-gold-400 font-sans tracking-wider flex flex-col gap-1">
                <p className="font-semibold">By : Undangan Abhita Demak</p>
                <p>@Zahyr : 087788130715</p>
              </div>
            </div>
          </footer>

        </motion.div>
      )}
    </div>
  );
}
