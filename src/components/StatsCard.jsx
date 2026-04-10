import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function StatsCard({ title, value, icon, color = "from-primary-500/20 to-primary-700/20", delay = 0 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const isNumber = typeof value === "number";
  const isPercentage = typeof value === "string" && value.endsWith("%");
  const numericTarget = isNumber ? value : isPercentage ? parseInt(value) : 0;

  useEffect(() => {
    if (!isNumber && !isPercentage) return;

    let start = 0;
    const duration = 1500;
    const increment = numericTarget / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericTarget) {
        setDisplayValue(numericTarget);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [numericTarget, isNumber, isPercentage]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay * 0.1, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${color} border border-white/5 p-6 group hover:border-primary-500/30 transition-all duration-300`}
    >
      {/* Background Glow */}
      <div className="absolute -top-12 -right-12 w-24 h-24 bg-primary-500/10 rounded-full blur-2xl group-hover:bg-primary-500/20 transition-all duration-500" />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          {icon && <span className="text-2xl">{icon}</span>}
        </div>
        <h2 className="text-3xl xl:text-4xl font-bold text-white">
          {isNumber
            ? displayValue.toLocaleString()
            : isPercentage
            ? `${displayValue}%`
            : value}
        </h2>
      </div>
    </motion.div>
  );
}
