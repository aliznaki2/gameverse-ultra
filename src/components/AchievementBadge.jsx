import { motion } from "framer-motion";
import { rarityColors } from "../data/achievements";

export default function AchievementBadge({ achievement, index = 0 }) {
  const colors = rarityColors[achievement.rarity] || rarityColors.Common;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      whileHover={{ y: -4 }}
      className={`relative rounded-2xl border ${colors.border} ${colors.bg} p-5 transition-all duration-300 group ${
        !achievement.unlocked ? "opacity-50 grayscale" : ""
      }`}
    >
      {/* Rarity indicator */}
      <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${colors.text} ${colors.bg} border ${colors.border}`}>
        {achievement.rarity}
      </div>

      {/* Icon */}
      <div className="text-4xl mb-3">{achievement.icon}</div>

      {/* Info */}
      <h4 className="text-white font-semibold text-sm mb-1">{achievement.title}</h4>
      <p className="text-gray-400 text-xs leading-relaxed mb-3">{achievement.description}</p>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <span className="text-primary-300 text-xs font-semibold">+{achievement.xp} XP</span>
        {achievement.unlocked ? (
          <span className="text-accent-green text-xs font-medium flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            Unlocked
          </span>
        ) : (
          <span className="text-gray-500 text-xs flex items-center gap-1">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            Locked
          </span>
        )}
      </div>

      {/* Game label */}
      <p className="text-gray-500 text-[10px] mt-2">{achievement.game}</p>
    </motion.div>
  );
}
