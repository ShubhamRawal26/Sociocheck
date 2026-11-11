import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, CheckCircle2, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export const ContactUsPage: React.FC = () => {
  const [topic, setTopic] = useState('General Support');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const topics = ['General Support', 'Report Network Issue', 'Suggest New Network', 'Partnership & API'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please fill out all fields before submitting.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError('Please provide a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        {/* Navigation Breadcrumb */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-wise-body hover:text-wise-ink mb-6 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to Universal Checker</span>
        </Link>

        {/* Header Section */}
        <div className="mb-8 pb-6 border-b border-wise-ink/10 text-center sm:text-left">
          <h1 className="text-3xl sm:text-5xl font-black text-wise-ink tracking-tight font-sans mb-3">
            Contact Us
          </h1>

          <p className="text-base text-wise-body font-normal leading-relaxed">
            Have questions, detected a platform API change, or want to suggest a new social network? Reach out below.
          </p>
        </div>

        {/* Contact Form Card */}
        <div className="bg-wise-canvas rounded-wise-xl p-6 sm:p-8 border border-wise-ink/10 shadow-xs">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="py-12 text-center flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20, delay: 0.1 }}
                className="w-14 h-14 rounded-full bg-wise-primary flex items-center justify-center text-wise-on-primary mb-4 shadow-sm"
              >
                <CheckCircle2 size={28} />
              </motion.div>
              <h3 className="text-2xl font-black text-wise-ink tracking-tight font-sans mb-2">
                Message Sent
              </h3>
              <p className="text-sm text-wise-body max-w-md mx-auto mb-6">
                Thank you, <span className="font-semibold text-wise-ink">{name}</span>. Your inquiry regarding{' '}
                <span className="font-semibold text-wise-ink">{topic}</span> has been received.
              </p>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName('');
                  setEmail('');
                  setMessage('');
                }}
                className="px-5 py-2.5 rounded-wise-pill bg-wise-ink text-wise-canvas text-xs font-bold hover:bg-wise-ink/90 transition-colors cursor-pointer"
              >
                Send Another Message
              </motion.button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Topic Selector */}
              <div>
                <label className="block text-xs font-bold text-wise-ink uppercase tracking-wider mb-2">
                  Inquiry Topic
                </label>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      key={t}
                      type="button"
                      onClick={() => setTopic(t)}
                      className={`px-3 py-1.5 rounded-wise-md text-xs font-semibold transition-all cursor-pointer ${
                        topic === t
                          ? 'bg-wise-ink text-wise-canvas shadow-xs'
                          : 'bg-wise-canvas-soft text-wise-body hover:text-wise-ink border border-wise-ink/10'
                      }`}
                    >
                      {t}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Name Input */}
              <div>
                <label className="block text-xs font-bold text-wise-ink uppercase tracking-wider mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 rounded-wise-md bg-wise-canvas-soft border border-wise-ink/15 text-sm text-wise-ink placeholder:text-wise-mute focus:outline-none focus:border-wise-ink transition-all"
                />
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-xs font-bold text-wise-ink uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-3.5 py-2.5 rounded-wise-md bg-wise-canvas-soft border border-wise-ink/15 text-sm text-wise-ink placeholder:text-wise-mute focus:outline-none focus:border-wise-ink transition-all"
                />
              </div>

              {/* Message Input */}
              <div>
                <label className="block text-xs font-bold text-wise-ink uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Provide details about your question, broken platform endpoint, or suggestion..."
                  className="w-full px-3.5 py-2.5 rounded-wise-md bg-wise-canvas-soft border border-wise-ink/15 text-sm text-wise-ink placeholder:text-wise-mute focus:outline-none focus:border-wise-ink transition-all resize-y"
                />
              </div>

              {/* Error Notification */}
              {error && (
                <div className="p-3 rounded-wise-md bg-wise-negative-bg text-wise-canvas text-xs font-semibold">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                type="submit"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-wise-xl bg-wise-primary text-wise-on-primary text-sm font-bold hover:bg-wise-primary-active transition-all shadow-xs cursor-pointer"
              >
                <Send size={15} />
                <span>Send Inquiry</span>
              </motion.button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};
