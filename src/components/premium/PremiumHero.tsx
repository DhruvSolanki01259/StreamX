import { Crown } from "lucide-react";
import Link from "next/link";
import React from "react";

const PremiumHero = () => {
  return (
    <section className="relative mb-8 overflow-hidden rounded-xl border border-white/5 bg-linear-to-br from-[#35151e] via-[#17131f] to-[#101014] px-5 py-12 text-center md:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(190,24,93,0.15),transparent_55%)]" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-pink-400">
          <Crown size={13} />
          StreamX Membership
        </div>

        <h1 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          Upgrade Your
          <br />
          Streaming Experience.
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-gray-400">
          Enjoy more entertainment, better quality, and uninterrupted streaming.
          Choose the plan that works for you.
        </p>

        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-pink-600 px-6 py-3 text-xs font-bold shadow-lg shadow-pink-600/20 transition hover:bg-pink-700"
        >
          <Crown size={15} />
          Upgrade Now
        </Link>
      </div>
    </section>
  );
};

export default PremiumHero;
