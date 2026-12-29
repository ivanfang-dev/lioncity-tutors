import { MATCH_TIME, FIRST_LESSON } from '@/data/promises';
import React, { useState } from "react";
import RiseIn from "@/components/RiseIn";
import { ChevronDown } from "lucide-react";

// SEO & Best Practice: FAQ data is kept separate. No changes needed here.
const faqs = [
  {
    question: "How much does it cost to request a tutor?",
    answer: "Nothing. Matching is free, and you pay the tutor’s rate directly to them once lessons begin."
  },
  {
    question: "How quickly will I receive tutor profiles?",
    answer: `Usually within ${MATCH_TIME} of your request. We work 7 days a week.`
  },
  {
    question: "What qualifications do your tutors have?",
    answer: "They range from university undergraduates to MOE-trained teachers. Every tutor is interviewed and reference-checked before we send you a profile."
  },
  {
    question: "Can I try a lesson before committing?",
    answer: `Yes. ${FIRST_LESSON}`
  }
];

// Best Practice: Individual FAQ item is its own component for clarity.
function FAQItem({ faq, isOpen, onClick }) {
  return (
    <details className="group/faq" open={isOpen}>
      {/* The toggle handler belongs on the <summary>, not on the <details>.
          On the parent it also caught every click that bubbled up from the
          ANSWER, so on a phone — where selecting text means touching the
          paragraph — reading an answer collapsed it. `preventDefault` still
          suppresses the native toggle so React stays the single source of
          truth for `open`. */}
      <summary
        onClick={(e) => {
          e.preventDefault();
          onClick();
        }}
        className="flex w-full cursor-pointer list-none items-start justify-between gap-4 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 [&::-webkit-details-marker]:hidden group"
      >
        <h3 className="text-base sm:text-lg font-semibold text-gray-900 group-hover:text-primary-deep transition-colors duration-200 leading-snug">
          {faq.question}
        </h3>
        <div className={`flex-shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
          <ChevronDown className={`mt-0.5 h-5 w-5 transition-colors duration-200 ${isOpen ? 'text-primary' : 'text-gray-400'}`} aria-hidden="true" />
        </div>
      </summary>
      
      {isOpen && (
        <div className="faq-expand text-gray-600">
          <div className="overflow-hidden">
            <div className="max-w-2xl pb-6 leading-relaxed text-pretty">
              {faq.answer}
            </div>
          </div>
        </div>
      )}
    </details>
  );
}


export default function FAQSection({ whatsappHref }) {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // SEO: Generate JSON-LD structured data for Google Rich Results.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <section className="section-padding bg-background-subtle">
      {/* Add the schema script to the head of your document */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <h2 className="text-balance text-gray-900">Questions parents ask</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600 text-pretty">
            Anything else?{' '}
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="-my-2 inline-block py-2 font-medium text-primary-deep underline underline-offset-4">
              Message us on WhatsApp
            </a>
          </p>
        </div>
        <RiseIn className="divide-y divide-gray-300 border-y border-gray-300 lg:col-span-8">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              faq={faq}
              isOpen={openIndex === index}
              onClick={() => toggleFAQ(index)}
            />
          ))}
        </RiseIn>
      </div>
    </section>
  );
}