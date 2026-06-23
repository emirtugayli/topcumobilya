'use client';

import { useState } from 'react';
import SectionHeading from '@/components/SectionHeading';
import type { FAQ } from '@/data/faqs';

interface FaqSectionProps {
  faqs: FAQ[];
  eyebrow?: string;
  title?: string;
  description?: string;
  background?: 'white' | 'wood';
}

export default function FaqSection({
  faqs,
  eyebrow = 'Sık Sorulan Sorular',
  title = 'Aklınızdaki Soruların Yanıtları',
  description = 'Merak ettikleriniz burada. Yanıtını bulamadığınız bir konu olursa bizi aramaktan çekinmeyin.',
  background = 'wood',
}: FaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="sss"
      className={`section ${background === 'wood' ? 'bg-wood-50' : 'bg-white'}`}
    >
      <div className="container-px">
        <SectionHeading
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-ink-900/10 overflow-hidden rounded-xl border border-ink-900/10 bg-white">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-wood-50"
                  >
                    <span className="text-[15.5px] font-semibold text-ink-900">
                      {faq.question}
                    </span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink-900/15 text-gold-dark transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
                      }`}
                      aria-hidden
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                </h3>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-[15px] leading-relaxed text-ink-600">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
