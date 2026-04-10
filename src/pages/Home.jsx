import { motion } from "framer-motion";
import { games } from "../data/games";
import { news } from "../data/news";
import HeroCarousel from "../components/HeroCarousel";
import GameCarousel from "../components/GameCarousel";
import GameCard from "../components/GameCard";
import NewsCard from "../components/NewsCard";
import SectionTitle from "../components/SectionTitle";

export default function Home() {
  const topRated = [...games].sort((a, b) => b.rating - a.rating).slice(0, 4);
  const newReleases = [...games]
    .sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate))
    .slice(0, 6);
  const onSale = games.filter((g) => g.discount > 0);

  const communityStats = [
    { label: "Active Players", value: "2.4M+", icon: "👥" },
    { label: "Games Available", value: "500+", icon: "🎮" },
    { label: "Achievements", value: "10K+", icon: "🏆" },
    { label: "Tournaments", value: "120+", icon: "⚔️" },
  ];

  return (
    <div className="bg-dark-900 min-h-screen">
      {/* Hero Carousel */}
      <HeroCarousel games={games} />

      {/* Trending Now - Horizontal Carousel */}
      <section className="relative py-16 max-w-7xl mx-auto">
        <GameCarousel
          games={games.slice(0, 8)}
          title="🔥 Trending Now"
          subtitle="Most played games this week"
        />
      </section>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

      {/* New Releases */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="New Releases"
          subtitle="The latest games just dropped — be the first to play"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {newReleases.map((game, i) => (
            <GameCard key={game.id} game={game} index={i} />
          ))}
        </div>
      </section>

      {/* Top Rated - Feature Section */}
      <section className="py-16 section-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Top Rated"
            subtitle="Highest rated by the community"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topRated.map((game, i) => (
              <GameCard key={game.id} game={game} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* On Sale */}
      {onSale.length > 0 && (
        <section className="py-16 max-w-7xl mx-auto">
          <GameCarousel
            games={onSale}
            title="💰 Special Offers"
            subtitle="Great games at incredible prices"
          />
        </section>
      )}

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

      {/* News & Updates */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="News & Updates"
          subtitle="Stay up to date with the gaming world"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.slice(0, 6).map((n, i) => (
            <NewsCard key={n.id} news={n} index={i} />
          ))}
        </div>
      </section>

      {/* Community Stats */}
      <section className="py-20 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary-900/10 to-dark-900" />
        <div className="absolute inset-0 bg-grid opacity-30" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="Join the Community"
            subtitle="Millions of gamers are already part of GameVerse"
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
            {communityStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-strong rounded-2xl p-6 text-center hover:border-primary-500/30 transition-all duration-300"
              >
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex flex-col sm:flex-row items-center gap-4">
              <button className="btn-primary text-lg px-10 py-4">
                Create Free Account
              </button>
              <button className="btn-outline text-lg px-10 py-4">
                Learn More
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
