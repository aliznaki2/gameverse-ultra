import { Link } from "react-router-dom";

const footerLinks = {
  Platform: [
    { label: "Browse Games", path: "/games" },
    { label: "Dashboard", path: "/dashboard" },
    { label: "Achievements", path: "/achievements" },
    { label: "Community", path: "/community" },
  ],
  Categories: [
    { label: "Action Games", path: "/games" },
    { label: "RPG Games", path: "/games" },
    { label: "Racing Games", path: "/games" },
    { label: "Strategy Games", path: "/games" },
  ],
  Support: [
    { label: "Settings", path: "/settings" },
    { label: "Help Center", path: "/" },
    { label: "Contact Us", path: "/" },
    { label: "Privacy Policy", path: "/" },
  ],
};

const socialLinks = [
  { label: "Twitter", icon: "𝕏" },
  { label: "Discord", icon: "🎮" },
  { label: "YouTube", icon: "▶" },
  { label: "Twitch", icon: "📺" },
];

export default function Footer() {
  return (
    <footer className="relative mt-20">
      {/* Gradient Separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />

      <div className="bg-dark-900/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link to="/" className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-cyan flex items-center justify-center font-display font-bold text-white text-sm">
                  GV
                </div>
                <span className="font-display font-bold text-xl tracking-wider">
                  <span className="text-white">GAME</span>
                  <span className="gradient-text">VERSE</span>
                </span>
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
                The ultimate gaming discovery platform. Explore top games, track
                achievements, connect with gamers, and level up your experience.
              </p>

              {/* Social Links */}
              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <button
                    key={social.label}
                    className="w-10 h-10 rounded-xl bg-dark-600 hover:bg-primary-500/20 border border-white/5 hover:border-primary-500/30 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                    title={social.label}
                  >
                    <span className="text-sm">{social.icon}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="font-semibold text-white text-sm uppercase tracking-wider mb-4">
                  {title}
                </h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.path}
                        className="text-gray-400 hover:text-primary-300 text-sm transition-colors duration-200 flex items-center gap-2 group"
                      >
                        <span className="w-0 group-hover:w-2 h-px bg-primary-400 transition-all duration-200" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="mt-12 pt-8 border-t border-white/5">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="font-semibold text-white mb-1">
                  Stay in the loop
                </h4>
                <p className="text-gray-400 text-sm">
                  Get the latest gaming news and updates delivered to your inbox.
                </p>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 md:w-64 px-4 py-3 rounded-xl bg-dark-600 border border-white/5 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-primary-500/50 transition-colors"
                />
                <button className="btn-primary text-sm px-6 py-3 whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © 2026 GameVerse Ultra. All rights reserved.
            </p>
            <div className="flex gap-6 text-gray-500 text-sm">
              <span className="hover:text-gray-300 cursor-pointer transition-colors">Terms</span>
              <span className="hover:text-gray-300 cursor-pointer transition-colors">Privacy</span>
              <span className="hover:text-gray-300 cursor-pointer transition-colors">Cookies</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
