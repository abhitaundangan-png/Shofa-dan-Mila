import { motion, AnimatePresence } from "motion/react";
import { Home, Heart, Calendar, MapPin } from "lucide-react";

interface BottomNavigationProps {
  activeSection: string;
  isVisible: boolean;
  onNavigate: (sectionId: string) => void;
}

export default function BottomNavigation({
  activeSection,
  isVisible,
  onNavigate,
}: BottomNavigationProps) {
  const menuItems = [
    { id: "home", label: "Cover", icon: Home },
    { id: "couple", label: "Mempelai", icon: Heart },
    { id: "event", label: "Acara", icon: Calendar },
    { id: "map", label: "Peta", icon: MapPin },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-sm pointer-events-none select-none">
      <motion.div
        initial={{ y: 80, opacity: 0, scale: 0.95 }}
        animate={{ 
          y: isVisible ? 0 : 80, 
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.95 
        }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className="w-full bg-white/80 hover:bg-white/90 backdrop-blur-lg border border-gold-300/40 shadow-[0_8px_30px_rgb(197,160,89,0.15)] rounded-full px-5 py-2 flex items-center justify-around pointer-events-auto transition-all duration-300"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(`section-${item.id}`)}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-col items-center justify-center py-2 px-3.5 cursor-pointer group focus:outline-none"
              title={item.label}
              id={`nav-item-${item.id}`}
            >
              {/* Animated active background bubble */}
              <AnimatePresence>
                {isActive && (
                  <motion.span
                    layoutId="activeNavBackground"
                    className="absolute inset-0 bg-gradient-to-r from-gold-500/10 to-gold-600/10 rounded-full border border-gold-500/20"
                    transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  />
                )}
              </AnimatePresence>

              {/* Icon with bouncing translation when active */}
              <motion.div
                animate={{ y: isActive ? -2 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="z-10 relative"
              >
                <Icon
                  size={19}
                  className={`transition-colors duration-300 ${
                    isActive
                      ? "text-gold-600 fill-gold-500/10 drop-shadow-[0_2px_4px_rgba(197,160,89,0.2)]"
                      : "text-gold-400/80 group-hover:text-gold-600"
                  }`}
                />
              </motion.div>

              {/* Text label */}
              <span
                className={`text-[10px] font-sans font-medium mt-0.5 tracking-wider transition-colors duration-300 z-10 ${
                  isActive 
                    ? "text-gold-800 font-semibold" 
                    : "text-gold-400 group-hover:text-gold-600"
                }`}
              >
                {item.label}
              </span>

              {/* Little active indicator dot below */}
              {isActive && (
                <motion.span
                  layoutId="activeDot"
                  className="absolute bottom-0 w-1 h-1 bg-gold-600 rounded-full"
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                />
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

