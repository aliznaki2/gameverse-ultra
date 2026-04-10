export default function ReviewCard({ review }) {
  const stars = Array.from({ length: 5 }, (_, i) => i < review.rating);

  return (
    <div className="glass-strong rounded-2xl p-6 hover:border-primary-500/20 transition-all duration-300">
      <div className="flex items-center gap-3 mb-4">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center text-white text-sm font-bold">
          {review.avatar}
        </div>
        <div className="flex-1">
          <h4 className="text-white text-sm font-semibold">{review.user}</h4>
          <p className="text-gray-500 text-xs">{review.date}</p>
        </div>
        {/* Stars */}
        <div className="flex gap-0.5">
          {stars.map((filled, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              className={`w-4 h-4 ${filled ? "text-accent-gold" : "text-gray-600"}`}
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          ))}
        </div>
      </div>
      <p className="text-gray-300 text-sm leading-relaxed">{review.comment}</p>
    </div>
  );
}
