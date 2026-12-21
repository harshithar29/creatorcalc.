import type { FaqItem } from "@/lib/types";

interface FaqAccordionProps {
  headingId: string;
  headingText: string;
  faqs: FaqItem[];
}

export function FaqAccordion({
  headingId,
  headingText,
  faqs,
}: FaqAccordionProps) {
  if (faqs.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="faq-accordion space-y-3">
      <h2 id={headingId} className="text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
        {headingText}
      </h2>
      <div className="space-y-3">
        {faqs.map((faq) => (
          <details key={faq.question}>
            <summary className="text-sm text-[var(--text-primary)] sm:text-base">
              {faq.question}
            </summary>
            <div className="faq-answer text-sm leading-relaxed">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
