import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'How does SocioCheck verify username availability?',
    answer:
      'SocioCheck dispatches live asynchronous requests directly to official network endpoints and verified namespace engines across 22 global platforms. It measures real HTTP response codes (such as 200 OK for taken handles and 404 Not Found for available ones), eliminating guesswork and outdated cached databases.',
  },
  {
    question: 'Can I check multiple social media platforms simultaneously?',
    answer:
      'Yes. Simply type your desired handle into the search bar once. Our engine concurrently audits YouTube, Instagram, Facebook, LinkedIn, X (Twitter), Reddit, TikTok, GitHub, and 14 other worldwide networks in under 800 milliseconds.',
  },
  {
    question: 'Why do different platforms have different username rules?',
    answer:
      'Each social platform maintains distinct architecture requirements. For instance, X (Twitter) limits handles to 15 characters, whereas YouTube allows up to 30 characters and GitHub allows 39. Platforms like Instagram disallow consecutive periods, and Facebook requires a minimum of 5 characters. SocioCheck automatically enforces these syntax rules before running the query.',
  },
  {
    question: 'Does SocioCheck store or track searched handles?',
    answer:
      'No. We adhere to a strict zero-log policy. Your searched usernames are processed exclusively in-memory during your session and are never saved to databases, logged on disk, or monetized through third-party data brokers.',
  },
  {
    question: 'What does an "Invalid" status badge mean?',
    answer:
      'An Invalid status indicates that the handle violates the target platform’s structural syntax rules—such as being too short, exceeding the platform’s maximum character length, or containing forbidden special characters (e.g., spaces or consecutive hyphens).',
  },
  {
    question: 'How do I claim a username once I find it is available?',
    answer:
      'Click the "Visit Profile" or claim action on any platform card. It will direct you straight to the platform’s official registration page where you can secure your handle before someone else claims it.',
  },
  {
    question: 'Is SocioCheck free for commercial branding and startups?',
    answer:
      'Yes, SocioCheck is completely free to use for individual creators, agencies, brand strategists, and startups conducting digital identity audits.',
  },
  {
    question: 'How often are deleted or inactive handles released by platforms?',
    answer:
      'Handle release policies vary by network. Platforms like GitHub and X occasionally release inactive accounts after extended dormancy periods, while others like Instagram and Facebook rarely recycle registered names. Using SocioCheck regularly helps you spot newly freed handles immediately.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full max-w-4xl mx-auto py-12 sm:py-16 px-4">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="text-center mb-8 sm:mb-10"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-xs font-semibold text-wise-body mb-3 shadow-xs">
          <HelpCircle size={13} className="text-wise-positive" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-wise-ink tracking-tight font-sans">
          Everything You Need to Know
        </h2>
        <p className="text-xs sm:text-sm text-wise-body max-w-lg mx-auto mt-2 font-normal leading-relaxed">
          Clear answers regarding handle verification, network character limits, and digital identity security.
        </p>
      </motion.div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04, duration: 0.3 }}
              className={`bg-wise-canvas rounded-wise-xl border transition-colors shadow-xs overflow-hidden ${
                isOpen ? 'border-wise-ink/20 shadow-sm' : 'border-wise-ink/10 hover:border-wise-ink/15'
              }`}
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-wise-ink hover:text-wise-positive-deep transition-colors cursor-pointer gap-4"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="shrink-0 text-wise-mute"
                >
                  <ChevronDown size={18} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.04, 0.62, 0.23, 0.98] }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-2 text-xs sm:text-sm text-wise-body leading-relaxed border-t border-wise-ink/5">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default FAQSection;
