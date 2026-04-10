import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useGame } from "../context/GameContext";

export default function GameCard({ game, index = 0 }) {
  const { isFavorite, toggleFavorite } = useGame();
  const favorited = isFavorite(game.id);
  const discountedPrice = game.discount
    ? (game.price * (1 - game.discount / 100)).toFixed(2)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="game-card group relative"
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {game.discount > 0 && (
            <span className="px-2 py-1 rounded-lg bg-accent-pink/90 text-white text-xs font-bold backdrop-blur-sm">
              -{game.discount}%
            </span>
          )}
          {game.featured && (
            <span className="px-2 py-1 rounded-lg bg-accent-gold/90 text-dark-900 text-xs font-bold backdrop-blur-sm">
              ⭐ Featured
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(game);
          }}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm ${
            favorited
              ? "bg-accent-pink/90 text-white shadow-neon-pink"
              : "bg-dark-900/60 text-gray-300 hover:bg-accent-pink/40 hover:text-white"
          }`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill={favorited ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        {/* Hover Overlay with Play Button */}
        <div className="absolute inset-0 bg-primary-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Link
            to={`/games/${game.id}`}
            className="w-14 h-14 rounded-full bg-primary-500/90 text-white flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300 hover:bg-primary-400 shadow-neon"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </Link>
        </div>

        {/* Rating Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-dark-900/80 backdrop-blur-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-accent-gold" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
          <span className="text-white text-xs font-semibold">{game.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <Link
              to={`/games/${game.id}`}
              className="text-white font-semibold text-base hover:text-primary-300 transition-colors line-clamp-1"
            >
              {game.title}
            </Link>
            <p className="text-gray-400 text-xs mt-0.5">{game.genre} • {game.developer}</p>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {game.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-white/5 text-gray-400 text-[10px] font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom Row */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          {/* Price */}
          <div className="flex items-center gap-2">
            {discountedPrice ? (
              <>
                <span className="text-gray-500 line-through text-xs">
                  ${game.price}
                </span>
                <span className="text-accent-green font-bold text-sm">
                  ${discountedPrice}
                </span>
              </>
            ) : (
              <span className="text-white font-bold text-sm">
                ${game.price}
              </span>
            )}
          </div>

          {/* Platforms */}
          <div className="flex items-center gap-1.5 text-gray-500 text-[10px]">
            {game.platforms.slice(0, 3).map((p) => (
              <span
                key={p}
                className="px-1.5 py-0.5 rounded bg-white/5 font-medium"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
