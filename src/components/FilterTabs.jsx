import { motion } from "framer-motion";

export default function FilterTabs({ genres, activeGenre, onSelect }) {
  return (
    <div className="flex flex-wrap gap-2 justify-center">
      {genres.map((genre) => {
        const isActive = genre === activeGenre;
        return (
          <motion.button
            key={genre}
            onClick={() => onSelect(genre)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-5 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
              isActive
                ? "text-white"
                : "text-gray-400 hover:text-white bg-dark-600/50 hover:bg-dark-500/50 border border-white/5"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="filter-active"
                className="absolute inset-0 bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{genre}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
