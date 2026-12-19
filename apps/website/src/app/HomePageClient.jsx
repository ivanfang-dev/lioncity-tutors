'use client';
import { MATCH_TIME, TUTOR_COUNT_LABEL } from '@/data/promises';
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_STANDARD, PRESS, STAGGER, enter } from "@/lib/motion";
import MapSection from "@/components/MapSection";
import ShortlistSection from "@/components/ShortlistSection";
import FeeSection from "@/components/FeeSection";
import ReviewsWall from "@/components/ReviewsWall";
import BrowseSection from "@/components/BrowseSection";
import Image from "next/image";
import { TuitionRequestSteps } from "@/components/FormSteps";
import FormStepper from "@/components/FormStepper";
import TutorPopup from "@/components/TutorPopup";
import MobileCTABar from "@/components/MobileCTABar";
import useTuitionRequestForm from "@/components/useTuitionRequestForm";
import { Star, CheckCircle, Users } from "lucide-react";

import ScrollProgress from "@/components/ScrollProgress";


// Remove lazy loading from FAQSection (import directly)
import FAQSection from '@/components/FAQSection';



export default function HomePageClient() {
  const formRef = useRef(null);
  const faqRef = useRef(null);
  const main = useRef(null);

  const form = useTuitionRequestForm();
  const { currentStep, status, handleSubmit, resetForm } = form;

  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: 'smooth' });
  // A tap on the map carries that neighbourhood into the request.
  const requestInArea = (area) => {
    form.setFormData((prev) => ({ ...prev, location: area }));
    scrollToForm();
  };

  const prefersReducedMotion = useReducedMotion();

  // `hidden` is deliberately empty. The hero is the whole pitch and the LCP element,
  // and a populated hidden state ships the headline, both CTAs and the trust chips at
  // opacity 0 in the server HTML — blank until hydration, blank forever if JS fails.
  // Resting visible and expressing the entrance as keyframes keeps the movement while
  // guaranteeing the hero is readable the moment the HTML lands. Travel only, no fade:
  // a replayed opacity flash is far more noticeable than a replayed 16px slide.
  const fadeUp = { hidden: {}, visible: { y: [16, 0] } };
  const fadeUpTransition = { duration: DURATION.base, ease: EASE_STANDARD };

  const whatsappMessage = `Hi LionCity Tutors! I'd like help finding a tutor.

Student level:
Subject(s):
Location:
Rate/hr:
Preferred days & timing: `;
  const whatsappHref = `https://wa.me/6588701152?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      <ScrollProgress />
      <main ref={main} className="bg-background-default text-text-default">
        <TutorPopup />
        <MobileCTABar
          onRequest={scrollToForm}
          formRef={formRef}
          whatsappHref={whatsappHref}
        />
        {/* Hero Section */}
        <section className="relative flex items-center bg-background-default px-4 sm:px-6 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-background-subtle/40 to-background-default pointer-events-none" />

          <div className="relative max-w-7xl mx-auto w-full py-16 sm:py-20 md:py-24">
            <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
              {/* Text Content */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  // Empty hidden state, same reason as `fadeUp`: this container wraps
                  // the entire hero copy block, so an opacity here blanks all of it.
                  hidden: {},
                  visible: { transition: { staggerChildren: STAGGER } },
                }}
                // Copy first on every width. The photo used to be `order-1` on
                // mobile, which put a 300px image between the navbar and the
                // headline: a parent opening the site on a phone saw a stock-ish
                // photo and had to scroll ~470px before reaching "The Right
                // Tutor. Matched in hours." — the entire pitch, and the first
                // CTA, below the fold. The two-column desktop layout is
                // unaffected; only the stacking order changed.
                className="text-center lg:text-left order-1"
              >
                <motion.p
                  variants={fadeUp}
                  transition={fadeUpTransition}
                  className="text-sm font-semibold tracking-[0.22em] uppercase text-primary mb-5"
                >
                  PSLE · O/N-Level · JC
                </motion.p>

                <motion.h1
                  variants={fadeUp}
                  transition={fadeUpTransition}
                  className="text-gray-900 leading-[0.98] mb-6"
                >
                  <span className="block">The <span className="text-primary">Right</span> Tutor.</span>
                  <span className="block">
                    Matched in{' '}
                    <span className="relative inline-block whitespace-nowrap">
                      hours
                      <svg
                        className="hero-underline absolute left-[-2%] -bottom-[0.18em] w-[104%] h-[0.5em] overflow-visible text-accent"
                        viewBox="0 0 200 18"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M3 12 C 40 4, 80 4, 110 9 C 140 14, 170 8, 197 6"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="7"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                    .
                  </span>
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  transition={fadeUpTransition}
                  className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0"
                >
                  Vetted, MOE-familiar tutors matched by hand — {' '}
                  <span className="font-semibold text-gray-900">within {MATCH_TIME}</span>. And parents never pay an agency fee.
                </motion.p>

                <motion.div
                  variants={fadeUp}
                  transition={fadeUpTransition}
                  className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start mb-8"
                >
                  {/* whileTap makes framer focusable; the button inside is the only Tab stop. */}
                  <motion.div
                    {...PRESS}
                    tabIndex={-1}
                    className="w-full sm:w-auto"
                  >
                    <Button
                      size="cta"
                      // Shorter padding on mobile; label stays 18.7px/700 for WCAG large-text contrast.
                      className="text-[18.7px] font-bold bg-accent-fill hover:bg-accent-fill-hover text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200 w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-5"
                      onClick={scrollToForm}
                    >
                      Request tutors
                    </Button>
                  </motion.div>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto border border-gray-300 hover:border-primary bg-white text-gray-600 hover:text-primary font-medium px-5 py-2.5 rounded-full text-sm shadow-sm hover:shadow transition-all duration-200"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-[#25D366]" aria-hidden="true">
                      <path d="M12 2a10 10 0 0 0-8.6 15.05L2 22l5.1-1.33A10 10 0 1 0 12 2Zm5.4 14.2c-.23.64-1.34 1.22-1.85 1.26-.5.05-.97.23-3.27-.68-2.76-1.09-4.5-3.9-4.64-4.08-.13-.18-1.1-1.46-1.1-2.79 0-1.32.7-1.97.94-2.24.24-.27.52-.34.7-.34l.5.01c.16 0 .38-.06.59.45.23.55.77 1.9.84 2.04.07.14.11.3.02.48-.09.18-.13.29-.27.45l-.4.46c-.13.13-.27.28-.12.54.15.27.66 1.09 1.42 1.76.97.87 1.79 1.13 2.05 1.26.27.14.42.11.58-.07.16-.18.66-.78.84-1.04.18-.27.36-.22.59-.13.23.09 1.48.7 1.74.82.27.13.44.2.5.31.07.11.07.64-.16 1.27Z" />
                    </svg>
                    <span>Or message us on WhatsApp</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </a>
                </motion.div>

                <motion.div
                  variants={fadeUp}
                  transition={fadeUpTransition}
                  // The three proof points used to sit in one wrapping row
                  // separated by literal "|" spans. Below ~560px the row wraps
                  // and every separator strands itself at the end of its line —
                  // "4.8/5 on Google |" — which reads as a rendering fault on
                  // the single most trust-bearing element of the page. Below sm
                  // the chips stack and the separators are simply not there;
                  // from sm up, where the row provably fits on one line, they
                  // come back and do their job.
                  className="inline-flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-x-3 gap-y-2 max-w-full bg-white px-4 py-3 sm:py-2 rounded-2xl sm:rounded-3xl shadow-sm border border-gray-100 text-sm text-gray-600 justify-center lg:justify-start"
                >
                  <div className="flex items-center gap-1.5">
                    <Star className="w-4 h-4 shrink-0 text-rating fill-current" aria-hidden="true" />
                    <span className="font-medium tabular-nums">4.8/5 on Google</span>
                  </div>
                  <span aria-hidden="true" className="hidden sm:inline text-gray-300">|</span>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="font-medium tabular-nums">100+ families matched</span>
                  </div>
                  <span aria-hidden="true" className="hidden sm:inline text-gray-300">|</span>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 shrink-0 text-primary" aria-hidden="true" />
                    <span className="font-medium tabular-nums">{TUTOR_COUNT_LABEL}</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Image */}
              <motion.div
                animate={prefersReducedMotion ? undefined : { scale: [0.97, 1] }}
                transition={{ duration: DURATION.base, delay: STAGGER * 2, ease: EASE_STANDARD }}
                className="relative h-[260px] sm:h-[400px] md:h-[450px] lg:h-[520px] rounded-2xl overflow-hidden shadow-xl order-2"
              >
                <Image
                  src="/final.webp"
                  alt="A dedicated tutor helping a student."
                  fill
                  priority
                  sizes="(max-width: 1023px) 94vw, (max-width: 1280px) 45vw, 608px"
                  className="object-cover"
                />
              </motion.div>
            </div>
          </div>
        </section>
        
        <MapSection onRequestArea={requestInArea} />
        <ShortlistSection />
        <FeeSection />
        
        <ReviewsWall />
        

    {/* --- Form Section with Corrected Props --- */}
    <section ref={formRef} className="section-padding form-section-gradient">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
  
      <motion.div
          className="form-card-container"
          {...enter(0, prefersReducedMotion)}
      >
        <h2 className="text-center text-gray-900 mb-4">Request tutors</h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-10 text-lg max-w-xl mx-auto text-pretty">
            About three minutes. Profiles reach you on WhatsApp within {MATCH_TIME}, and matching is free.
        </p>
            <div className="bg-background-card rounded-xl shadow-lg p-5 sm:p-8">
                {status.submitted ? (
                    <div className="text-center py-10" role="status">
                        {/* The tick draws itself once: the one celebration on the page, for the one action that earns it. */}
                        <svg viewBox="0 0 64 64" className="success-tick mx-auto mb-5 h-16 w-16 text-primary" aria-hidden="true">
                            <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.15" />
                            <circle className="success-tick-ring" cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="3" pathLength="1" />
                            <path className="success-tick-mark" d="M20 33.5l8 8 16-17" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
                        </svg>
                        <h2 className="section-title text-gray-900 mb-2">Request received</h2>
                        <p className="text-gray-600 mb-6 max-w-sm mx-auto text-pretty">
                            We are messaging tutors now. Their profiles reach you on WhatsApp within {MATCH_TIME}.
                        </p>
                        <Button variant="outline" className="rounded-full" onClick={resetForm}>
                            Request for another child
                        </Button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <FormStepper currentStep={currentStep} />
                        {status.error && <div className="bg-red-100 text-red-800 p-4 rounded-md mb-6">{status.error}</div>}
                        
                        {/* Make sure you pass the consolidated handleChange to all steps */}
                        <TuitionRequestSteps form={form} />
                    </form>
                )}
            </div>
            </motion.div>
            </div>
        </section>
        
        {/* FAQ */}
        <div ref={faqRef}>
          <FAQSection />
        </div>

        <BrowseSection />

      </main>
    </>
  );
}