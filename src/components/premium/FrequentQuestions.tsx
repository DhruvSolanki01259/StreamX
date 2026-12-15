import React from "react";

const faqs = [
  {
    question: "What is StreamX Premium?",
    answer:
      "StreamX Premium is our flagship membership plan offering ad-free streaming, 4K Ultra HD and HDR playback where available, offline downloads, support for multiple simultaneous streams, and priority customer support.",
  },
  {
    question: "Can I cancel my subscription?",
    answer:
      "Yes! You can cancel your subscription at any time. Your membership benefits will remain available until the end of your current billing period.",
  },
  {
    question: "Which devices are supported?",
    answer:
      "StreamX supports compatible smartphones, tablets, laptops, desktop browsers and Smart TVs. Available video quality depends on your device and internet connection.",
  },
  {
    question: "Does StreamX support 4K?",
    answer:
      "Yes. Premium members can enjoy 4K Ultra HD and HDR content where available, provided they use a compatible device and display.",
  },
  {
    question: "Can I change my plan?",
    answer:
      "Yes. You can upgrade or downgrade your subscription plan at any time. Your new plan will be applied according to your billing cycle.",
  },
];

const FrequentQuestions = () => {
  return (
    <section className="mb-8">
      <h2 className="mb-4 text-xl font-bold">Frequently Asked Questions</h2>

      <div className="space-y-2">
        {faqs.map((faq, index) => (
          <details
            key={faq.question}
            className="group overflow-hidden rounded-lg border border-white/5 bg-[#15151b]"
            open={index === 0}
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 text-xs font-bold transition hover:bg-white/2">
              {faq.question}

              <span className="text-gray-400 transition-transform group-open:rotate-180">
                ↓
              </span>
            </summary>

            <div className="border-t border-white/5 px-4 py-4 text-[11px] leading-relaxed text-gray-400">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FrequentQuestions;
