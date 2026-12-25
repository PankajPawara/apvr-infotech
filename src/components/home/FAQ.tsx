import { useEffect, useId, useState } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi2';
import { faqData } from '../../data/home';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [hydrated, setHydrated] = useState(false);
  const baseId = useId();

  useEffect(() => {
    setHydrated(true);
  }, []);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div
      data-hydrated={hydrated ? 'true' : 'false'}
      className="space-y-3 rounded-3xl border border-blue-soft/35 bg-surface-subtle/85 p-4 sm:p-6"
    >
      {faqData.items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;
        const num = String(index + 1).padStart(2, '0');

        return (
          <div
            key={item.question}
            data-open={isOpen ? 'true' : 'false'}
            className={`faq-item overflow-hidden rounded-2xl border transition-colors ${
              isOpen
                ? 'border-blue-soft/75 bg-white shadow-[0_10px_24px_-16px_rgba(37,99,235,0.28)]'
                : 'border-border-token bg-white/80 hover:border-blue-soft/50 hover:bg-white'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-[var(--font-heading)] text-[0.95rem] font-semibold text-navy sm:px-6 sm:text-base"
              >
                <span className="flex items-start gap-2.5">
                  <span className="tabular-figures mt-0.5 shrink-0 text-xs font-bold text-primary-accessible sm:text-sm">
                    {num}.
                  </span>
                  <span>{item.question}</span>
                </span>
                <span
                  className={`faq-chevron-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isOpen
                      ? 'border-primary-accessible bg-primary-accessible text-white'
                      : 'border-blue-soft/60 bg-surface-soft/70 text-primary-accessible'
                  }`}
                >
                  <HiOutlineChevronDown className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="faq-answer-wrap"
            >
              <div className="faq-answer-inner">
                <p className="px-5 pb-5 text-sm leading-relaxed text-body sm:px-6 sm:pl-12 sm:text-[0.9375rem]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
