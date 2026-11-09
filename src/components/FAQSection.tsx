import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    question: 'How does SocialHandleCheck verify username availability?',
    answer:
      'SocialHandleCheck dispatches live asynchronous requests directly to official network endpoints and verified namespace engines across 22 global platforms. It measures real HTTP response codes (such as 200 OK for taken handles and 404 Not Found for available ones), eliminating guesswork and outdated cached databases.',
  },
  {
    question: 'Can I check multiple social media platforms simultaneously?',
    answer:
      'Yes. Simply type your desired handle into the search bar once. Our engine concurrently audits YouTube, Instagram, Facebook, LinkedIn, X (Twitter), Reddit, TikTok, GitHub, and 14 other worldwide networks in under 800 milliseconds.',
  },
  {
    question: 'Why do different platforms have different username rules?',
    answer:
      'Each social platform maintains distinct architecture requirements. For instance, X (Twitter) limits handles to 15 characters, whereas YouTube allows up to 30 characters and GitHub allows 39. Platforms like Instagram disallow consecutive periods, and Facebook requires a minimum of 5 characters. SocialHandleCheck automatically enforces these syntax rules before running the query.',
  },
  {
    question: 'Does SocialHandleCheck store or track searched handles?',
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
    question: 'Is SocialHandleCheck free for commercial branding and startups?',
    answer:
      'Yes, SocialHandleCheck is completely free to use for individual creators, agencies, brand strategists, and startups conducting digital identity audits.',
  },
  {
    question: 'How often are deleted or inactive handles released by platforms?',
    answer:
      'Handle release policies vary by network. Platforms like GitHub and X occasionally release inactive accounts after extended dormancy periods, while others like Instagram and Facebook rarely recycle registered names. Using SocialHandleCheck regularly helps you spot newly freed handles immediately.',
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="w-full max-w-4xl mx-auto py-12 sm:py-16 px-4">
      <div className="text-center mb-8 sm:mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-wise-pill bg-wise-canvas border border-wise-ink/10 text-xs font-semibold text-wise-body mb-3 shadow-xs">
          <HelpCircle size={13} className="text-wise-positive" />
          <span>Frequently Asked Questions</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black text-wise-ink tracking-tight font-sans">
          Everything You Need to Know
        </h2>
        <p className="text-xs sm:text-sm text-wise-body max-w-lg mx-auto mt-2 font-normal leading-relaxed">
          Clear answers regarding handle verification, network character limits, and digital identity security.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="bg-wise-canvas rounded-wise-xl border border-wise-ink/10 overflow-hidden shadow-xs transition-colors"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full flex items-center justify-between p-4 sm:p-5 text-left text-sm sm:text-base font-bold text-wise-ink hover:text-wise-positive-deep transition-colors cursor-pointer gap-4"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={18}
                  className={`text-wise-mute shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-wise-ink' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0 text-xs sm:text-sm text-wise-body leading-relaxed border-t border-wise-ink/5 mt-1 pt-3 animate-in fade-in duration-150">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

