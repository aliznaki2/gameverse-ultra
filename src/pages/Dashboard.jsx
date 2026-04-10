import { motion } from "framer-motion";
import StatsCard from "../components/StatsCard";
import ProgressRing from "../components/ProgressRing";
import { useGame } from "../context/GameContext";
import { games } from "../data/games";
import { achievements } from "../data/achievements";

export default function Dashboard() {
  const { user } = useGame();

  const stats = [
    { title: "Games Played", value: user.gamesPlayed, icon: "🎮", color: "from-primary-500/20 to-primary-700/20" },
    { title: "Achievements", value: achievements.filter((a) => a.unlocked).length, icon: "🏆", color: "from-accent-gold/10 to-amber-700/10" },
    { title: "Total XP", value: user.xp, icon: "⚡", color: "from-accent-cyan/10 to-blue-700/10" },
    { title: "Win Rate", value: `${user.winRate}%`, icon: "📈", color: "from-accent-green/10 to-emerald-700/10" },
  ];

  const recentActivities = [
    { action: "Played Cyber Strike", detail: "Ranked Match — Victory", time: "2 hours ago", icon: "🎮", color: "text-accent-cyan" },
    { action: "Achievement Unlocked", detail: "Sharpshooter — 500 headshots", time: "5 hours ago", icon: "🏆", color: "text-accent-gold" },
    { action: "Completed Level 10", detail: "Neon Drift — Speed Demon", time: "1 day ago", icon: "⚡", color: "text-accent-green" },
    { action: "Added to Favorites", detail: "Shadow Realm", time: "2 days ago", icon: "❤️", color: "text-accent-pink" },
    { action: "Joined Tournament", detail: "Cyber Strike Championship", time: "3 days ago", icon: "⚔️", color: "text-primary-300" },
    { action: "New Friend Added", detail: "Maya Chen is now a friend", time: "4 days ago", icon: "🤝", color: "text-accent-cyan" },
  ];

  const quickActions = [
    { label: "Continue Playing", desc: "Cyber Strike", icon: "▶️", color: "from-primary-500/20 to-indigo-600/20" },
    { label: "Browse Games", desc: "Discover new titles", icon: "🔍", color: "from-cyan-500/20 to-blue-600/20" },
    { label: "Achievements", desc: `${achievements.filter((a) => a.unlocked).length}/${achievements.length} unlocked`, icon: "🏆", color: "from-amber-500/20 to-orange-600/20" },
    { label: "Community", desc: "Join the conversation", icon: "💬", color: "from-emerald-500/20 to-teal-600/20" },
  ];

  // Gaming streaks (last 7 days)
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const streakData = [3, 5, 2, 7, 4, 8, 6]; // hours played

  return (
    <div className="bg-dark-900 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10"
        >
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-white text-xl font-bold shadow-neon">
              AZ
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">
                Welcome back, <span className="gradient-text">{user.name}</span>
              </h1>
              <p className="text-gray-400">
                Level {user.level} • {user.rank} Rank • {user.totalHours} hours played
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="glass rounded-xl px-4 py-2 text-sm text-gray-300">
              🔥 7 day streak
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-10">
          {stats.map((s, i) => (
            <StatsCard
              key={s.title}
              title={s.title}
              value={s.value}
              icon={s.icon}
              color={s.color}
              delay={i}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          {/* Activity Timeline */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivities.map((act, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="glass rounded-xl p-4 flex items-center gap-4 hover:border-primary-500/20 transition-all duration-300"
                >
                  <div className={`text-2xl ${act.color}`}>{act.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium">{act.action}</p>
                    <p className="text-gray-400 text-xs">{act.detail}</p>
                  </div>
                  <span className="text-gray-500 text-xs whitespace-nowrap">{act.time}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Overall Progress */}
            <div className="glass-strong rounded-2xl p-6">
              <h4 className="text-sm font-semibold text-white mb-4">Overall Completion</h4>
              <div className="flex justify-center">
                <ProgressRing
                  percentage={Math.round(
                    games.reduce((sum, g) => sum + g.progress, 0) / games.length
                  )}
                  size={140}
                />
              </div>
              <p className="text-gray-400 text-sm text-center mt-3">
                Across {games.length} games
              </p>
            </div>

            {/* Weekly Streak */}
            <div className="glass-strong rounded-2xl p-6">
              <h4 className="text-sm font-semibold text-white mb-4">This Week</h4>
              <div className="flex items-end justify-between gap-2 h-24">
                {weekDays.map((day, i) => (
                  <div key={day} className="flex flex-col items-center gap-2 flex-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${(streakData[i] / 8) * 100}%` }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="w-full rounded-t-md bg-gradient-to-t from-primary-500 to-primary-400 min-h-[4px]"
                    />
                    <span className="text-gray-500 text-[10px]">{day}</span>
                  </div>
                ))}
              </div>
              <p className="text-gray-400 text-xs text-center mt-3">
                {streakData.reduce((a, b) => a + b, 0)}h played this week
              </p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action, i) => (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl bg-gradient-to-br ${action.color} border border-white/5 p-5 cursor-pointer hover:border-primary-500/30 transition-all duration-300`}
            >
              <div className="text-3xl mb-3">{action.icon}</div>
              <h4 className="text-white font-semibold text-sm">{action.label}</h4>
              <p className="text-gray-400 text-xs mt-1">{action.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
