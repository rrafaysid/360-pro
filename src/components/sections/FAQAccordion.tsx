import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/cn';

export interface AccordionEntry {
  id?: string;
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: AccordionEntry[];
  defaultOpenIndex?: number | null;
  className?: string;
}

export function FAQAccordion({
  items,
  defaultOpenIndex = 0,
  className,
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const reducedMotion = useReducedMotion();

  return (
    <div className={cn('space-y-3', className)}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${item.id ?? idx}`;
        const buttonId = `faq-btn-${item.id ?? idx}`;

        return (
          <div
            key={item.id ?? item.question}
            className={cn(
              'overflow-hidden rounded-card border bg-white transition-all duration-200',
              isOpen
                ? 'border-ink-navy/15 border-l-4 border-l-teal shadow-soft'
                : 'border-ink-navy/10 hover:bg-paper/80',
            )}
          >
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-sans text-base font-semibold text-ink-navy transition-colors sm:px-6"
              >
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors',
                    isOpen ? 'bg-teal text-white' : 'bg-paper text-ink-navy',
                  )}
                >
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
            </h3>

            {reducedMotion ? (
              isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="border-t border-ink-navy/5 px-5 pb-5 pt-3 text-sm leading-relaxed text-charcoal sm:px-6 sm:text-base"
                >
                  {item.answer}
                </div>
              )
            ) : (
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-ink-navy/5 px-5 pb-5 pt-3 text-sm leading-relaxed text-charcoal sm:px-6 sm:text-base">
                      {item.answer}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            )}
          </div>
        );
      })}
    </div>
  );
}
