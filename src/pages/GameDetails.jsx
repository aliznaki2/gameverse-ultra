import { useParams, Link } from "react-router-dom";
import { games } from "../data/games";
import { reviews } from "../data/reviews";
import { motion } from "framer-motion";
import { useGame } from "../context/GameContext";
import ReviewCard from "../components/ReviewCard";
import ProgressRing from "../components/ProgressRing";
import GameCarousel from "../components/GameCarousel";

export default function GameDetails() {
  const { id } = useParams();
  const game = games.find((g) => g.id === Number(id));
  const { isFavorite, toggleFavorite } = useGame();

  if (!game) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎮</div>
          <h2 className="text-2xl font-bold text-white mb-2">Game Not Found</h2>
          <p className="text-gray-400 mb-6">The game you're looking for doesn't exist.</p>
          <Link to="/games" className="btn-primary">Browse Games</Link>
        </div>
      </div>
    );
  }

  const gameReviews = reviews.filter((r) => r.gameId === game.id);
  const avgRating = gameReviews.length
    ? (gameReviews.reduce((sum, r) => sum + r.rating, 0) / gameReviews.length).toFixed(1)
    : game.rating;
  const favorited = isFavorite(game.id);
  const discountedPrice = game.discount
    ? (game.price * (1 - game.discount / 100)).toFixed(2)
    : null;
  const relatedGames = games.filter((g) => g.genre === game.genre && g.id !== game.id);

  return (
    <div className="bg-dark-900 min-h-screen">
      {/* Hero Banner */}
      <div className="relative h-[50vh] min-h-[400px]">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-dark-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-900/80 to-transparent" />

        {/* Back Button */}
        <Link
          to="/games"
          className="absolute top-24 left-6 flex items-center gap-2 text-gray-300 hover:text-white transition-colors bg-dark-900/50 backdrop-blur-sm px-4 py-2 rounded-xl"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Genre + Tags */}
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary-500/20 border border-primary-500/30 text-primary-300 text-sm font-medium">
                  {game.genre}
                </span>
                {game.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-white/5 text-gray-400 text-sm">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                {game.title}
              </h1>

              {/* Meta info */}
              <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-accent-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-white font-semibold">{avgRating}</span>
                  <span>({gameReviews.length} reviews)</span>
                </div>
                <span>•</span>
                <span>👥 {game.players} players</span>
                <span>•</span>
                <span>📅 {new Date(game.releaseDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</span>
              </div>

              {/* Description */}
              <div className="glass-strong rounded-2xl p-6 mb-8">
                <h3 className="text-lg font-semibold text-white mb-3">About</h3>
                <p className="text-gray-300 leading-relaxed">{game.description}</p>
              </div>

              {/* Game Info Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Developer", value: game.developer, icon: "🛠️" },
                  { label: "Genre", value: game.genre, icon: "🎭" },
                  { label: "Release", value: new Date(game.releaseDate).toLocaleDateString("en-US", { month: "short", year: "numeric" }), icon: "📅" },
                  { label: "Players", value: game.players, icon: "👥" },
                ].map((info) => (
                  <div key={info.label} className="glass rounded-xl p-4 text-center">
                    <div className="text-2xl mb-2">{info.icon}</div>
                    <p className="text-gray-400 text-xs mb-1">{info.label}</p>
                    <p className="text-white font-semibold text-sm">{info.value}</p>
                  </div>
                ))}
              </div>

              {/* Reviews */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-6">
                  Player Reviews
                  {gameReviews.length > 0 && (
                    <span className="text-gray-400 text-sm font-normal ml-2">
                      ({gameReviews.length})
                    </span>
                  )}
                </h3>
                {gameReviews.length > 0 ? (
                  <div className="space-y-4">
                    {gameReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                ) : (
                  <div className="glass rounded-2xl p-8 text-center">
                    <p className="text-gray-400">No reviews yet. Be the first!</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="sticky top-24 space-y-6"
            >
              {/* Price Card */}
              <div className="glass-strong rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                  {discountedPrice ? (
                    <>
                      <span className="text-3xl font-bold text-accent-green">${discountedPrice}</span>
                      <span className="text-gray-500 line-through text-lg">${game.price}</span>
                      <span className="px-2 py-1 rounded-lg bg-accent-pink/20 text-accent-pink text-sm font-bold">
                        -{game.discount}%
                      </span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-white">${game.price}</span>
                  )}
                </div>

                <button className="btn-primary w-full text-center mb-3 py-3.5">
                  🎮 Play Now
                </button>

                <button
                  onClick={() => toggleFavorite(game)}
                  className={`w-full py-3.5 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                    favorited
                      ? "bg-accent-pink/20 text-accent-pink border border-accent-pink/30"
                      : "bg-white/5 text-gray-300 border border-white/10 hover:border-primary-500/30"
                  }`}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill={favorited ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {favorited ? "In Favorites" : "Add to Favorites"}
                </button>
              </div>

              {/* Platforms */}
              <div className="glass-strong rounded-2xl p-6">
                <h4 className="text-sm font-semibold text-white mb-3">Available On</h4>
                <div className="flex flex-wrap gap-2">
                  {game.platforms.map((p) => (
                    <span key={p} className="px-3 py-1.5 rounded-lg bg-white/5 text-gray-300 text-sm border border-white/5">
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              {/* Progress */}
              <div className="glass-strong rounded-2xl p-6 flex flex-col items-center">
                <h4 className="text-sm font-semibold text-white mb-4 self-start">Your Progress</h4>
                <ProgressRing percentage={game.progress} />
                <p className="text-gray-400 text-sm mt-3">{game.progress}% completed</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Related Games */}
        {relatedGames.length > 0 && (
          <section className="py-16">
            <GameCarousel
              games={relatedGames}
              title="Similar Games"
              subtitle={`More ${game.genre} games you might enjoy`}
            />
          </section>
        )}
      </div>
    </div>
  );
}
