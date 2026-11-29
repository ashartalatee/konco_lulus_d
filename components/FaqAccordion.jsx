"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/data/content";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div>
      {faqs.map((item, i) => {
        const isOpen = openIndex === i;
        return (
          <div
            key={item.q}
            className="mb-3 overflow-hidden rounded-xl border border-line"
          >
            <button
              type="button"
              className="flex min-h-[44px] w-full items-center justify-between gap-3 px-4 py-4 text-left text-[15px] font-semibold text-navy-900 sm:px-[18px]"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              {item.q}
              <Plus
                className={`h-4 w-4 flex-shrink-0 text-blue-600 transition-transform duration-200 ${
                  isOpen ? "rotate-45" : ""
                }`}
              />
            </button>
            <div
              className="grid text-[14px] leading-relaxed text-ink-soft transition-all duration-200"
              style={{
                gridTemplateRows: isOpen ? "1fr" : "0fr",
              }}
            >
              <div className="overflow-hidden">
                <p className="px-4 pb-4 sm:px-[18px]">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
