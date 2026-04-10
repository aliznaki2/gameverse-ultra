import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useGame } from "../context/GameContext";
import SectionTitle from "../components/SectionTitle";

export default function Favorites() {
  const { favorites, removeFavorite } = useGame();
  const [sortBy, setSortBy] = useState("added");

  const sortedFavorites = [...favorites].sort((a, b) => {
    switch (sortBy) {
      case "name": return a.title.localeCompare(b.title);
      case "rating": return b.rating - a.rating;
      default: return 0;
    }
  });

  return (
    <div className="bg-dark-900 min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="My Favorites ❤️"
          subtitle="Your personal gaming collection"
        />

        {favorites.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-3xl bg-dark-600 flex items-center justify-center text-5xl">
              💔
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">No favorites yet</h3>
            <p className="text-gray-400 mb-8 max-w-md mx-auto">
              Start adding games to your favorites by clicking the heart icon on any game card.
            </p>
            <Link to="/games" className="btn-primary">
              Browse Games
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-gray-400 text-sm">
                <span className="text-white font-semibold">{favorites.length}</span> games saved
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 rounded-xl bg-dark-600 border border-white/5 text-gray-300 text-sm focus:outline-none cursor-pointer"
              >
                <option value="added">Date Added</option>
                <option value="name">Name (A-Z)</option>
                <option value="rating">Rating</option>
              </select>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence>
                {sortedFavorites.map((game, i) => (
                  <motion.div
                    key={game.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ delay: i * 0.05 }}
                    className="game-card group relative"
                  >
                    {/* Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={game.image}
                        alt={game.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />

                      {/* Remove button */}
                      <button
                        onClick={() => removeFavorite(game.id)}
                        className="absolute top-3 right-3 w-9 h-9 rounded-full bg-accent-pink/90 text-white flex items-center justify-center hover:bg-red-500 transition-colors backdrop-blur-sm"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      </button>

                      {/* Rating */}
                      <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-dark-900/80 backdrop-blur-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-accent-gold" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                        <span className="text-white text-xs font-semibold">{game.rating}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <Link
                        to={`/games/${game.id}`}
                        className="text-white font-semibold hover:text-primary-300 transition-colors"
                      >
                        {game.title}
                      </Link>
                      <p className="text-gray-400 text-sm mt-1">{game.genre} • {game.developer}</p>

                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                        <span className="text-white font-bold text-sm">
                          {game.discount > 0 ? (
                            <span className="text-accent-green">
                              ${(game.price * (1 - game.discount / 100)).toFixed(2)}
                            </span>
                          ) : (
                            `$${game.price}`
                          )}
                        </span>
                        <Link
                          to={`/games/${game.id}`}
                          className="text-primary-400 text-sm hover:text-primary-300 transition-colors flex items-center gap-1"
                        >
                          Details
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
