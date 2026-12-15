import { Check, Crown } from "lucide-react";
import Link from "next/link";
import React from "react";

const subscriptionPlans = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for casual viewers.",
    badge: "FREE",
    features: [
      "Limited content access",
      "Standard video quality",
      "Advertisements",
      "Basic watchlist",
      "One device",
    ],
    button: "Continue with Free",
    href: "/",
    popular: false,
    premium: false,
  },
  {
    name: "Standard",
    price: "$12.99",
    description: "More entertainment, fewer interruptions.",
    badge: "STANDARD",
    features: [
      "Ad-free streaming",
      "Full HD video quality",
      "Unlimited watchlist",
      "Multiple supported devices",
      "Monthly subscription",
    ],
    button: "Choose Standard",
    href: "/",
    popular: false,
    premium: false,
  },
  {
    name: "Premium",
    price: "$19.99",
    description: "The ultimate streaming experience.",
    badge: "PREMIUM",
    features: [
      "Everything in Standard",
      "4K Ultra HD where available",
      "HDR support with compatible devices",
      "Multiple simultaneous streams",
      "Priority support",
      "Monthly subscription",
    ],
    button: "Upgrade Now",
    href: "/",
    popular: true,
    premium: true,
  },
];

const Plans = () => {
  return (
    <section id="plans" className="mb-8 scroll-mt-6">
      <div className="mb-4">
        <h2 className="text-xl font-bold">Choose Your Plan</h2>
        <p className="mt-1 text-xs text-gray-500">
          Flexible membership options with a streaming experience tailored for
          everyone.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {subscriptionPlans.map((plan) => (
          <div
            key={plan.name}
            className={`relative flex flex-col rounded-xl border p-5 ${
              plan.popular
                ? "border-pink-500/60 bg-linear-to-b from-[#24131d] to-[#15151b] shadow-lg shadow-pink-500/5"
                : "border-white/5 bg-[#15151b]"
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-3 right-4 rounded-full bg-pink-600 px-3 py-1 text-[9px] font-bold uppercase tracking-wider">
                Most Popular
              </div>
            )}

            <div className="mb-4 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-gray-300">
                {plan.premium && (
                  <Crown size={12} className="mr-1 inline text-yellow-400" />
                )}
                {plan.name}
              </span>

              <span className="rounded bg-[#25252d] px-2 py-1 text-[9px] font-semibold text-gray-400">
                {plan.badge}
              </span>
            </div>

            <div className="flex items-end gap-1">
              <span className="text-3xl font-extrabold tracking-tight">
                {plan.price}
              </span>
              <span className="mb-1 text-[10px] text-gray-500">/ month</span>
            </div>

            <p className="mt-2 text-[11px] text-gray-500">{plan.description}</p>

            <div className="my-5 h-px bg-white/5" />

            <ul className="flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2 text-[11px] text-gray-300"
                >
                  <Check
                    size={13}
                    className={`mt-0.5 shrink-0 ${
                      plan.premium ? "text-pink-400" : "text-gray-400"
                    }`}
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              href={plan.href}
              className={`mt-6 block rounded-lg px-4 py-3 text-center text-xs font-bold transition ${
                plan.popular
                  ? "bg-pink-600 text-white hover:bg-pink-700"
                  : "bg-[#25252d] text-white hover:bg-[#33333d]"
              }`}
            >
              {plan.button}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Plans;
