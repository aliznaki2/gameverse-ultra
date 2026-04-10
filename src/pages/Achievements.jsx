import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { achievements, rarityColors } from "../data/achievements";
import AchievementBadge from "../components/AchievementBadge";
import SectionTitle from "../components/SectionTitle";

const rarityFilters = ["All", "Common", "Rare", "Epic", "Legendary"];

export default function Achievements() {
  const [activeRarity, setActiveRarity] = useState("All");
  const [showOnly, setShowOnly] = useState("all"); // all | unlocked | locked

  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalXP = achievements.filter((a) => a.unlocked).reduce((sum, a) => sum + a.xp, 0);

  const filtered = useMemo(() => {
    let result = [...achievements];
    if (activeRarity !== "All") {
      result = result.filter((a) => a.rarity === activeRarity);
    }
    if (showOnly === "unlocked") {
      result = result.filter((a) => a.unlocked);
    } else if (showOnly === "locked") {
      result = result.filter((a) => !a.unlocked);
    }
    return result;
  }, [activeRarity, showOnly]);

  return (
    <div className="bg-dark-900 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Achievements"
          subtitle="Track your gaming milestones and rewards"
        />

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-2xl p-6 text-center"
          >
            <p className="text-gray-400 text-sm mb-2">Unlocked</p>
            <div className="text-3xl font-bold text-white mb-2">
              {unlockedCount} <span className="text-gray-500 text-lg">/ {achievements.length}</span>
            </div>
            <div className="w-full h-2 rounded-full bg-dark-600 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(unlockedCount / achievements.length) * 100}%` }}
                transition={{ duration: 1 }}
                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-cyan"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-2xl p-6 text-center"
          >
            <p className="text-gray-400 text-sm mb-2">Total XP Earned</p>
            <div className="text-3xl font-bold gradient-text">{totalXP.toLocaleString()}</div>
            <p className="text-gray-500 text-xs mt-2">From achievements</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-2xl p-6 text-center"
          >
            <p className="text-gray-400 text-sm mb-2">Rarest Achievement</p>
            <div className="text-3xl mb-1">
              {achievements.find((a) => a.unlocked && a.rarity === "Legendary")?.icon ||
                achievements.find((a) => a.unlocked && a.rarity === "Epic")?.icon || "🔒"}
            </div>
            <p className="text-accent-gold text-sm font-semibold">
              {achievements.find((a) => a.unlocked && a.rarity === "Legendary")?.title ||
                achievements.find((a) => a.unlocked && a.rarity === "Epic")?.title || "None yet"}
            </p>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Rarity Tabs */}
          <div className="flex flex-wrap gap-2">
            {rarityFilters.map((rarity) => {
              const isActive = rarity === activeRarity;
              const colors = rarityColors[rarity] || {};
              return (
                <button
                  key={rarity}
                  onClick={() => setActiveRarity(rarity)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? rarity === "All"
                        ? "bg-primary-500/20 text-white border border-primary-500/30"
                        : `${colors.bg} ${colors.text} border ${colors.border}`
                      : "text-gray-400 bg-dark-600/50 border border-white/5 hover:text-white"
                  }`}
                >
                  {rarity}
                </button>
              );
            })}
          </div>

          {/* Status Filter */}
          <div className="flex gap-1 bg-dark-600 rounded-xl p-1 border border-white/5">
            {["all", "unlocked", "locked"].map((status) => (
              <button
                key={status}
                onClick={() => setShowOnly(status)}
                className={`px-4 py-1.5 rounded-lg text-sm capitalize transition-all ${
                  showOnly === status
                    ? "bg-primary-500/20 text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Count */}
        <p className="text-gray-400 text-sm mb-6">
          Showing <span className="text-white font-semibold">{filtered.length}</span> achievements
        </p>

        {/* Achievements Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔒</div>
            <h3 className="text-lg font-semibold text-white mb-2">No achievements found</h3>
            <p className="text-gray-400">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((achievement, i) => (
              <AchievementBadge key={achievement.id} achievement={achievement} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
