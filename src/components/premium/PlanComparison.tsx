import { Download, Headphones, MonitorPlay, Zap } from "lucide-react";
import React from "react";

const compareItems = [
  {
    icon: Zap,
    title: "Ad-Free Streaming",
    description: "Enjoy your favorite content without interruptions.",
  },
  {
    icon: MonitorPlay,
    title: "4K Ultra HD",
    description: "Experience stunning picture quality where available.",
  },
  {
    icon: Download,
    title: "Offline Downloads",
    description: "Take your favorite entertainment anywhere.",
  },
  {
    icon: Headphones,
    title: "Priority Support",
    description: "Get dedicated assistance whenever you need it.",
  },
];

const PlanComparison = () => {
  return (
    <section className="mb-8">
      <h2 className="mb-4 text-xl font-bold">Why Choose StreamX Premium?</h2>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {compareItems.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-white/5 bg-[#15151b] p-5"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-pink-500/10 text-pink-500">
                <Icon size={20} />
              </div>

              <h3 className="text-sm font-bold">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-gray-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PlanComparison;
