import { motion } from "framer-motion";

export default function StatsCards({ cards = [] }) {
  return (
    <div className="grid md:grid-cols-2 grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => (
        <motion.div
          key={card.title}
          whileHover={{
            borderColor: "rgb(234,179,8)",
            boxShadow: "0 24px 60px -20px rgba(234,179,8,0.35)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="group rounded-[28px] bg-zinc-900 border border-white/5 p-5 sm:p-6 lg:p-8"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] font-bold text-zinc-500 transition-colors group-hover:text-yellow-400">
                {card.title}
              </p>

              <h2 className="text-4xl font-black mt-5 text-white">
                {card.value}
              </h2>
            </div>

            <div
              className={`w-14 h-14 rounded-2xl bg-black flex items-center justify-center ${card.color}`}
            >
              {card.icon}
            </div>
          </div>

          {card.subtitle && (
            <p className="text-sm text-zinc-500 mt-6">
              {card.subtitle}
            </p>
          )}
        </motion.div>
      ))}
    </div>
  );
}