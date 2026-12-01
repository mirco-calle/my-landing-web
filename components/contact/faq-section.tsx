"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQ {
  id: number;
  question: string;
  answer: string;
}

interface FAQSectionProps {
  faqs: FAQ[];
}

export const FAQSection = ({ faqs }: FAQSectionProps) => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="w-full space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        const panelId = `faq-panel-${faq.id}`;
        return (
          <div key={faq.id} className="card overflow-hidden">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleFAQ(faq.id)}
                className="w-full flex items-center justify-between p-5 md:p-6 hover:bg-slate-700/30 transition-colors text-left min-h-[48px]"
              >
                <span className="font-semibold text-sm md:text-base pr-4 text-white">
                  {faq.question}
                </span>
                <ChevronDown
                  size={20}
                  aria-hidden="true"
                  className={`flex-shrink-0 text-tech-400 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </h3>

            <div
              id={panelId}
              hidden={!isOpen}
              className="px-5 md:px-6 pb-5 md:pb-6 border-t border-slate-700/50 pt-4"
            >
              <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
