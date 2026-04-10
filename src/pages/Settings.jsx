import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";

export default function Settings() {
  const [theme, setTheme] = useState("midnight");
  const [notifications, setNotifications] = useState({
    achievements: true,
    news: true,
    friends: true,
    promotions: false,
  });
  const [language, setLanguage] = useState("en");

  const toggleNotif = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="bg-dark-900 min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          title="Settings"
          subtitle="Customize your experience"
          align="left"
        />

        <div className="space-y-6">
          {/* Account */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Account</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400 block mb-1.5">Display Name</label>
                <input
                  type="text"
                  defaultValue="Ali Znaki"
                  className="w-full px-4 py-3 rounded-xl bg-dark-600 border border-white/5 text-white focus:outline-none focus:border-primary-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1.5">Email</label>
                <input
                  type="email"
                  defaultValue="ali@gameverse.com"
                  className="w-full px-4 py-3 rounded-xl bg-dark-600 border border-white/5 text-white focus:outline-none focus:border-primary-500/50 transition-colors"
                />
              </div>
              <div>
                <label className="text-sm text-gray-400 block mb-1.5">Username</label>
                <input
                  type="text"
                  defaultValue="@aliznaki"
                  className="w-full px-4 py-3 rounded-xl bg-dark-600 border border-white/5 text-white focus:outline-none focus:border-primary-500/50 transition-colors"
                />
              </div>
            </div>
          </motion.div>

          {/* Theme */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-strong rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Appearance</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { id: "midnight", label: "Midnight", colors: "from-dark-900 to-dark-800", border: "border-primary-500/30" },
                { id: "dark", label: "Dark", colors: "from-gray-900 to-gray-800", border: "border-gray-500/30" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={`p-4 rounded-xl border-2 transition-all duration-300 ${
                    theme === t.id
                      ? `${t.border} bg-gradient-to-br ${t.colors}`
                      : "border-white/5 bg-dark-600 hover:border-white/10"
                  }`}
                >
                  <div className={`w-full h-12 rounded-lg bg-gradient-to-br ${t.colors} mb-2 border border-white/5`} />
                  <p className="text-sm text-white font-medium">{t.label}</p>
                  {theme === t.id && (
                    <span className="text-primary-300 text-xs">Active</span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-strong rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Notifications</h3>
            <div className="space-y-4">
              {[
                { key: "achievements", label: "Achievement Unlocked", desc: "Get notified when you unlock new achievements" },
                { key: "news", label: "News & Updates", desc: "Stay informed about game updates and events" },
                { key: "friends", label: "Friend Activity", desc: "Know when friends are online or achieve something" },
                { key: "promotions", label: "Promotions & Deals", desc: "Special offers and discount notifications" },
              ].map((notif) => (
                <div key={notif.key} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-white text-sm font-medium">{notif.label}</p>
                    <p className="text-gray-500 text-xs">{notif.desc}</p>
                  </div>
                  <button
                    onClick={() => toggleNotif(notif.key)}
                    className={`relative w-12 h-6 rounded-full transition-all duration-300 ${
                      notifications[notif.key] ? "bg-primary-500" : "bg-dark-400"
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                        notifications[notif.key] ? "translate-x-7" : "translate-x-1"
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Language */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-strong rounded-2xl p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4">Language</h3>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-dark-600 border border-white/5 text-white focus:outline-none focus:border-primary-500/50 cursor-pointer"
            >
              <option value="en">English</option>
              <option value="fr">Français</option>
              <option value="ar">العربية</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
              <option value="ja">日本語</option>
            </select>
          </motion.div>

          {/* Save Button */}
          <div className="flex justify-end gap-3">
            <button className="btn-outline px-6 py-2.5">Cancel</button>
            <button className="btn-primary px-6 py-2.5">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}
