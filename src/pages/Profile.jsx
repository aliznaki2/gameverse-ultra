import { motion } from "framer-motion";
import { useGame } from "../context/GameContext";
import { achievements } from "../data/achievements";
import GameCarousel from "../components/GameCarousel";
import { games } from "../data/games";

export default function Profile() {
  const { user, favorites } = useGame();
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const totalXP = achievements.filter((a) => a.unlocked).reduce((sum, a) => sum + a.xp, 0);

  const profileStats = [
    { label: "Games Owned", value: games.length, icon: "🎮" },
    { label: "Hours Played", value: user.totalHours, icon: "⏰" },
    { label: "Achievements", value: `${unlockedCount}/${achievements.length}`, icon: "🏆" },
    { label: "Favorites", value: favorites.length, icon: "❤️" },
  ];

  const topAchievements = achievements
    .filter((a) => a.unlocked)
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 4);

  return (
    <div className="bg-dark-900 min-h-screen pt-20 pb-16">
      {/* Banner */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <img
          src={games[0]?.image}
          alt="Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-dark-900/20" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center sm:items-end gap-6 mb-10"
        >
          <div className="relative">
            <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-white text-3xl font-bold shadow-neon border-4 border-dark-900">
              AZ
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-accent-green border-3 border-dark-900 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>

          <div className="text-center sm:text-left flex-1">
            <h1 className="text-2xl md:text-3xl font-bold text-white">{user.name}</h1>
            <p className="text-gray-400">{user.username} • Member since {user.memberSince}</p>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-2">
              <span className="px-3 py-1 rounded-full bg-primary-500/20 border border-primary-500/30 text-primary-300 text-xs font-medium">
                🎖️ Level {user.level}
              </span>
              <span className="px-3 py-1 rounded-full bg-accent-gold/20 border border-accent-gold/30 text-accent-gold text-xs font-medium">
                💎 {user.rank}
              </span>
              <span className="text-gray-400 text-sm">{totalXP} XP</span>
            </div>
          </div>

          <button className="btn-outline text-sm px-6 py-2.5">
            ✏️ Edit Profile
          </button>
        </motion.div>

        {/* XP Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-strong rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Progress to Level {user.level + 1}</span>
            <span className="text-sm text-primary-300 font-semibold">{user.xp} / {user.xpToNext} XP</span>
          </div>
          <div className="w-full h-3 rounded-full bg-dark-600 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(user.xp / user.xpToNext) * 100}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-cyan"
              style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.3)" }}
            />
          </div>
          <p className="text-gray-500 text-xs mt-2">
            {user.xpToNext - user.xp} XP until next level
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {profileStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="glass rounded-2xl p-5 text-center hover:border-primary-500/20 transition-all duration-300"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Achievements Showcase */}
        <div className="mb-10">
          <h3 className="text-xl font-bold text-white mb-6">🏆 Top Achievements</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {topAchievements.map((achievement, i) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="glass-strong rounded-2xl p-5 text-center hover:border-primary-500/20 transition-all duration-300"
              >
                <div className="text-4xl mb-2">{achievement.icon}</div>
                <h4 className="text-white font-semibold text-sm">{achievement.title}</h4>
                <p className="text-primary-300 text-xs mt-1">+{achievement.xp} XP</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Recent Games Carousel */}
        <div className="mb-10">
          <GameCarousel
            games={games.slice(0, 6)}
            title="Recently Played"
            subtitle="Continue where you left off"
          />
        </div>
      </div>
    </div>
  );
}
