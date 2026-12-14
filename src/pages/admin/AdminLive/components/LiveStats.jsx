import { motion } from "framer-motion";
import { DollarSign, Users, Eye, Gift } from "lucide-react";

const HOVER = {
  scale: 1.02,
  boxShadow: "0 0 24px rgba(245, 158, 11, 0.15)",
  borderColor: "rgba(245, 158, 11, 0.4)",
};

const SPRING = { type: "spring", stiffness: 260, damping: 22 };

export default function LiveStats({ stats }) {
  const cards = [
    {
      title: "Today's Earnings",
      value: `$${stats?.earnings || 0}`,
      icon: <DollarSign size={28} />,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      title: "Total Viewers",
      value: (stats?.viewers || 0).toLocaleString(),
      icon: <Eye size={28} />,
      color: "text-yellow-400",
      bg: "bg-yellow-500/10",
    },
    {
      title: "Subscribers Watching",
      value: (stats?.subscribers || 0).toLocaleString(),
      icon: <Users size={28} />,
      color: "text-sky-400",
      bg: "bg-sky-500/10",
    },
    {
      title: "Tips Received",
      value: `$${stats?.tips || 0}`,
      icon: <Gift size={28} />,
      color: "text-pink-400",
      bg: "bg-pink-500/10",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card) => (
        <motion.div
          key={card.title}
          whileHover={HOVER}
          transition={SPRING}
          className="group rounded-[30px] border border-white/5 bg-zinc-900 p-7 cursor-default"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[.25em] text-zinc-500 font-bold group-hover:text-amber-400 transition-colors">
                {card.title}
              </p>
              <h2 className="text-4xl font-black mt-5">{card.value}</h2>
            </div>

            <div
              className={`w-16 h-16 rounded-2xl flex items-center justify-center ${card.bg} ${card.color}`}
            >
              {card.icon}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
