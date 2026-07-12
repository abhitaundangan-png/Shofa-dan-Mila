import { useState, useEffect } from "react";
import { motion } from "motion/react";

interface CountdownProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  useEffect(() => {
    const calculateTime = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference <= 0) {
        setIsCompleted(true);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
      setIsCompleted(false);
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  if (isCompleted) {
    return (
      <div className="text-center py-4 px-6 rounded-xl bg-gold-100/50 border border-gold-300 text-gold-800 font-serif font-medium text-lg animate-pulse select-none">
        Momen bahagia telah tiba! ✨
      </div>
    );
  }

  // Helper to pad numbers with a leading zero
  const formatNum = (num: number) => String(num).padStart(2, "0");

  const countdownItems = [
    { label: "Hari", value: formatNum(timeLeft.days) },
    { label: "Jam", value: formatNum(timeLeft.hours) },
    { label: "Menit", value: formatNum(timeLeft.minutes) },
    { label: "Detik", value: formatNum(timeLeft.seconds) },
  ];

  return (
    <div className="flex justify-center items-center gap-2 sm:gap-4 py-2 select-none">
      {countdownItems.map((item, idx) => (
        <div key={idx} className="flex items-center">
          <div className="flex flex-col items-center">
            {/* Minimalist Transparent Box */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.6 }}
              className="w-14 h-14 sm:w-16 sm:h-16 flex flex-col justify-center items-center bg-white/30 backdrop-blur-xs rounded-xl border border-gold-300/30 relative"
            >
              <span className="font-serif text-2xl sm:text-3xl font-medium text-gold-700 leading-none">
                {item.value}
              </span>
            </motion.div>
            <span className="text-[8px] sm:text-[9px] tracking-[0.15em] text-gold-500 font-sans uppercase font-medium mt-1.5">
              {item.label}
            </span>
          </div>

          {/* Elegant Dot Separator between columns */}
          {idx < countdownItems.length - 1 && (
            <div className="text-gold-300/60 font-serif text-lg mx-1 sm:mx-2 self-start mt-5 select-none">:</div>
          )}
        </div>
      ))}
    </div>
  );
}
