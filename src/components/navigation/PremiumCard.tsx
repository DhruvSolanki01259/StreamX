import { Crown } from "lucide-react";
import Link from "next/link";

const PremiumCard = () => {
  return (
    <div className="hidden lg:block p-3 shrink-0">
      <div className="bg-[#1c1c24] border border-white/5 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-2">
          <Crown size={15} className="text-amber-400 shrink-0" />

          <span className="text-xs font-semibold">StreamX Pro</span>
        </div>

        <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
          4K Ultra HD, Dolby Atmos, and offline downloads.
        </p>

        <Link href="/premium">
          <button
            className="w-full bg-[#e11d48] hover:bg-rose-700
              transition-colors rounded-md py-2 text-xs font-semibold"
          >
            Upgrade
          </button>
        </Link>
      </div>
    </div>
  );
};

export default PremiumCard;
