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
      className="mx-auto max-w-3xl divide-y divide-navy/15 border-y border-navy/15"
    >
      {faqData.items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={item.question}
            data-open={isOpen ? 'true' : 'false'}
            className={`faq-item ${
              isOpen ? 'bg-surface-soft/45' : 'bg-white hover:bg-surface-subtle/70'
            }`}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-[var(--font-heading)] text-base font-semibold text-navy sm:px-6 sm:py-5"
              >
                <span>{item.question}</span>
                <span
                  className={`faq-chevron-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border ${
                    isOpen
                      ? 'border-primary-accessible bg-primary-accessible text-white'
                      : 'border-border-token bg-surface-subtle text-navy'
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
                <p className="px-5 pb-6 text-sm leading-relaxed text-body sm:px-6 sm:text-base">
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
