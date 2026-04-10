import { motion } from "framer-motion";

export default function NewsCard({ news, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -4 }}
      className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${news.color} border ${news.borderColor} p-6 group hover:shadow-lg transition-all duration-300 cursor-pointer`}
    >
      {/* Icon */}
      <div className="text-4xl mb-4">{news.image}</div>

      {/* Category + Date */}
      <div className="flex items-center gap-3 mb-3">
        <span className="px-2.5 py-0.5 rounded-full bg-white/10 text-white text-xs font-medium">
          {news.category}
        </span>
        <span className="text-gray-400 text-xs">{news.date}</span>
      </div>

      {/* Title */}
      <h3 className="text-white font-semibold text-base mb-2 line-clamp-2 group-hover:text-primary-300 transition-colors">
        {news.title}
      </h3>

      {/* Excerpt */}
      <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
        {news.excerpt}
      </p>

      {/* Read More */}
      <div className="mt-4 flex items-center gap-2 text-primary-400 text-sm font-medium group-hover:gap-3 transition-all">
        Read more
        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </motion.div>
  );
}
