import { Crown, Sparkles } from "lucide-react";
import Link from "next/link";

const FinalCTA = () => {
  return (
    <section className="relative overflow-hidden rounded-xl border border-white/5 bg-linear-to-br from-[#35151e] via-[#1b1522] to-[#111116] px-5 py-10 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(190,24,93,0.14),transparent_60%)]" />

      <div className="relative z-10">
        <Sparkles size={22} className="mx-auto mb-3 text-pink-400" />

        <h2 className="text-2xl font-extrabold">
          Your Next Favorite Story Awaits.
        </h2>

        <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-gray-400">
          Unlock 4K Ultra HD, ad-free cinema, and unlimited offline downloads
          across all your devices.
        </p>

        <Link
          href="/"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-pink-600 px-6 py-3 text-xs font-bold transition hover:bg-pink-700"
        >
          <Crown size={14} />
          Upgrade Now
        </Link>
      </div>
    </section>
  );
};

export default FinalCTA;
