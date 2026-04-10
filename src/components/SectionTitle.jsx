export default function SectionTitle({ title, subtitle, align = "center" }) {
  return (
    <div className={`mb-10 ${align === "center" ? "text-center" : "text-left"}`}>
      <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-sm md:text-base max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
      {align === "center" && (
        <div className="mt-4 mx-auto w-20 h-1 rounded-full bg-gradient-to-r from-primary-500 to-accent-cyan" />
      )}
    </div>
  );
}
