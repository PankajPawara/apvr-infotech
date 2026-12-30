import { useId, useState } from 'react';
import { HiOutlineMinus, HiOutlinePlus } from 'react-icons/hi2';
import { faqData, type FaqItem } from '../../data/home';
import AnimatedContent from '../ui/AnimatedContent';

interface FAQProps {
  items?: FaqItem[];
}

/**
 * Accessible FAQ Accordion — defaults to the 7 homepage questions, or accepts
 * service-specific questions on `/services/[slug]`.
 * Minimum 56–64px row target, full-row button trigger, clear +/- indicator, keyboard & ARIA compliant.
 */
export default function FAQ({ items = faqData.items }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <AnimatedContent distance={26} duration={0.7} delay={0.05} stagger={0.09}>
      <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const buttonId = `${baseId}-btn-${index}`;
        const panelId = `${baseId}-panel-${index}`;

        return (
          <div
            key={item.question}
            data-open={isOpen ? 'true' : 'false'}
            className="faq-item overflow-hidden rounded-[12px] bg-white"
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex min-h-[60px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-[var(--font-heading)] text-[15px] font-semibold leading-snug text-navy transition-colors hover:bg-[var(--surface-subtle)]/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-6 sm:text-base"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    isOpen
                      ? 'border-primary-hover bg-primary-hover text-white'
                      : 'border-border-token bg-surface-soft text-primary-hover'
                  }`}
                >
                  {isOpen ? (
                    <HiOutlineMinus className="h-4 w-4" />
                  ) : (
                    <HiOutlinePlus className="h-4 w-4" />
                  )}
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
                <p className="border-t border-border-token/70 px-5 pt-3 pb-5 text-sm leading-[1.65] text-body sm:px-6 sm:text-[15px]">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
      </div>
    </AnimatedContent>
  );
}
