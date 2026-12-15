import { Crown } from "lucide-react";
import React from "react";

const comparisons = [
  {
    feature: "Advertisements",
    free: "Included",
    standard: "Ad-free",
    premium: "Ad-free",
  },
  {
    feature: "Video Quality",
    free: "Standard (720p)",
    standard: "Full HD (1080p)",
    premium: "4K Ultra HD + HDR",
  },
  {
    feature: "Available Content",
    free: "Limited selection",
    standard: "Full catalog",
    premium: "Full catalog + early premieres",
  },
  {
    feature: "Simultaneous Streams",
    free: "1 stream",
    standard: "2 streams",
    premium: "4 streams",
  },
  {
    feature: "Supported Devices",
    free: "Web & Mobile",
    standard: "TV, Web, Mobile, Tablet",
    premium: "All devices + 4K Smart TVs",
  },
  {
    feature: "Download Support",
    free: "Not included",
    standard: "Up to 25 titles",
    premium: "Unlimited offline downloads",
  },
  {
    feature: "Customer Support",
    free: "Help Center",
    standard: "Standard email & chat",
    premium: "24/7 Priority support",
  },
];

const Features = () => {
  return (
    <section className="mb-8">
      <div className="mb-4">
        <h2 className="text-xl font-bold">Feature Comparison</h2>
        <p className="mt-1 text-xs text-gray-500">
          Compare membership benefits and find your perfect plan.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-white/5">
        <table className="w-full min-w-162.5 border-collapse text-left">
          <thead>
            <tr className="bg-[#1b1b23] text-[11px]">
              <th className="px-4 py-4 font-bold">Feature</th>
              <th className="px-4 py-4 font-bold text-gray-400">Free</th>
              <th className="px-4 py-4 font-bold text-gray-300">Standard</th>
              <th className="px-4 py-4 font-bold text-pink-400">
                <Crown size={12} className="mr-1 inline" />
                Premium
              </th>
            </tr>
          </thead>

          <tbody>
            {comparisons.map((item, index) => (
              <tr
                key={item.feature}
                className={`border-t border-white/5 text-[11px] ${
                  index % 2 === 0 ? "bg-[#141419]" : "bg-[#111116]"
                }`}
              >
                <td className="px-4 py-4 font-semibold text-gray-200">
                  {item.feature}
                </td>
                <td className="px-4 py-4 text-gray-500">{item.free}</td>
                <td className="px-4 py-4 text-gray-400">{item.standard}</td>
                <td className="px-4 py-4 font-medium text-gray-200">
                  {item.premium}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Features;
