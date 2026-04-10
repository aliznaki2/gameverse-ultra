import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { useGame } from "../context/GameContext";

const leaderboard = [
  { rank: 1, name: "DragonSlayer99", level: 45, xp: 12500, wins: 892, avatar: "DS", medal: "🥇" },
  { rank: 2, name: "NeonPhantom", level: 42, xp: 11200, wins: 845, avatar: "NP", medal: "🥈" },
  { rank: 3, name: "ShadowBlade", level: 40, xp: 10800, wins: 801, avatar: "SB", medal: "🥉" },
  { rank: 4, name: "Ali Znaki", level: 21, xp: 2890, wins: 420, avatar: "AZ", medal: "" },
  { rank: 5, name: "CyberWolf", level: 38, xp: 9900, wins: 756, avatar: "CW", medal: "" },
  { rank: 6, name: "PixelQueen", level: 36, xp: 9200, wins: 698, avatar: "PQ", medal: "" },
  { rank: 7, name: "StarHunter", level: 35, xp: 8800, wins: 672, avatar: "SH", medal: "" },
  { rank: 8, name: "BlazeRunner", level: 33, xp: 8100, wins: 610, avatar: "BR", medal: "" },
];

const communityPosts = [
  {
    user: "DragonSlayer99",
    avatar: "DS",
    content: "Just hit a 15-win streak in Cyber Strike! New personal best 🔥",
    likes: 234,
    comments: 45,
    time: "2h ago",
  },
  {
    user: "NeonPhantom",
    avatar: "NP",
    content: "The new Shadow Realm DLC is absolutely incredible. The boss fights are on another level!",
    likes: 189,
    comments: 67,
    time: "4h ago",
  },
  {
    user: "PixelQueen",
    avatar: "PQ",
    content: "Looking for teammates for the Neon Drift tournament. DM me if you're Diamond rank or above! 🏁",
    likes: 156,
    comments: 89,
    time: "6h ago",
  },
  {
    user: "StarHunter",
    avatar: "SH",
    content: "Finally unlocked the Legendary 'Drift King' achievement after 1000+ perfect drifts. Worth every second! 👑",
    likes: 312,
    comments: 56,
    time: "8h ago",
  },
];

export default function Community() {
  const { user } = useGame();

  const communityStats = [
    { label: "Active Now", value: "12,453", icon: "🟢" },
    { label: "Total Members", value: "2.4M", icon: "👥" },
    { label: "Posts Today", value: "8,921", icon: "💬" },
    { label: "Tournaments", value: "12", icon: "⚔️" },
  ];

  return (
    <div className="bg-dark-900 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Community"
          subtitle="Connect with gamers around the world"
        />

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {communityStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-strong rounded-2xl p-5 text-center"
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-xl font-bold text-white">{stat.value}</div>
              <p className="text-gray-400 text-xs mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Leaderboard */}
          <div className="lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              🏆 Leaderboard
            </h3>
            <div className="glass-strong rounded-2xl overflow-hidden">
              {leaderboard.map((player, i) => (
                <motion.div
                  key={player.rank}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-3 p-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors ${
                    player.name === user.name ? "bg-primary-500/10" : ""
                  }`}
                >
                  <span className="text-lg w-8 text-center">
                    {player.medal || `#${player.rank}`}
                  </span>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                    player.rank <= 3
                      ? "bg-gradient-to-br from-accent-gold to-amber-600"
                      : "bg-gradient-to-br from-primary-500 to-primary-700"
                  }`}>
                    {player.avatar}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${
                      player.name === user.name ? "text-primary-300" : "text-white"
                    }`}>
                      {player.name}
                      {player.name === user.name && " (You)"}
                    </p>
                    <p className="text-gray-500 text-xs">Level {player.level} • {player.wins} wins</p>
                  </div>
                  <span className="text-accent-cyan text-sm font-semibold">
                    {player.xp.toLocaleString()} XP
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Community Feed */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              💬 Community Feed
            </h3>
            <div className="space-y-4">
              {communityPosts.map((post, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="glass-strong rounded-2xl p-5 hover:border-primary-500/20 transition-all duration-300"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-white text-xs font-bold">
                      {post.avatar}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white text-sm font-semibold">{post.user}</h4>
                      <p className="text-gray-500 text-xs">{post.time}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">{post.content}</p>
                  <div className="flex items-center gap-6 pt-3 border-t border-white/5">
                    <button className="flex items-center gap-1.5 text-gray-400 hover:text-accent-pink text-sm transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {post.likes}
                    </button>
                    <button className="flex items-center gap-1.5 text-gray-400 hover:text-primary-400 text-sm transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-1.5 text-gray-400 hover:text-accent-cyan text-sm transition-colors ml-auto">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                      </svg>
                      Share
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Join CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-accent-cyan opacity-20" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div className="relative p-10 md:p-16 text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-4">
              Join the GameVerse Community
            </h2>
            <p className="text-gray-300 max-w-xl mx-auto mb-8">
              Connect with millions of gamers, share your achievements, and compete in tournaments.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="btn-primary text-lg px-8 py-3.5 flex items-center gap-2">
                🎮 Join Discord
              </button>
              <button className="btn-outline text-lg px-8 py-3.5">
                Learn More
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
