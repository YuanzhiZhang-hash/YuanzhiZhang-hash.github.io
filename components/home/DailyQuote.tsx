"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { Quote, RotateCw, Expand, X } from "lucide-react";
import { useSiteConfig } from "@/components/providers/SiteConfigProvider";

export default function DailyQuote() {
  const { dailyQuoteContent, dailyQuoteAuthor, dailyQuotes, dailyQuoteInterval, dailyQuoteAutoSwitch } = useSiteConfig();
  const [showModal, setShowModal] = useState(false);
  const [index, setIndex] = useState(0);
  const quotes = useMemo(() => {
    const entries = Array.isArray(dailyQuotes) ? dailyQuotes.filter(q => typeof q?.content === "string" && q.content.trim()).map(q => ({ content: q.content.trim(), author: typeof q.author === "string" ? q.author.trim() : "" })) : [];
    return entries.length ? entries : [{ content: dailyQuoteContent?.trim() || "愿你在平凡的日子里，也能发现生活的光。", author: dailyQuoteAuthor?.trim() || "" }];
  }, [dailyQuotes, dailyQuoteContent, dailyQuoteAuthor]);
  const quotesKey = JSON.stringify(quotes);
  const currentIndex = index % quotes.length;
  const { content, author } = quotes[currentIndex];
  const intervalSeconds = Math.min(86400, Math.max(1, Math.floor(Number(dailyQuoteInterval) || 30)));
  const nextQuote = () => setIndex(current => (current + 1) % quotes.length);

  useEffect(() => { setIndex(0); }, [quotesKey]);
  useEffect(() => {
    if (!dailyQuoteAutoSwitch || quotes.length < 2 || showModal) return;
    const timer = window.setTimeout(() => setIndex(current => (current + 1) % quotes.length), intervalSeconds * 1000);
    return () => window.clearTimeout(timer);
  }, [index, quotesKey, quotes.length, intervalSeconds, dailyQuoteAutoSwitch, showModal]);

  useEffect(() => {
    if (!showModal) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setShowModal(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [showModal]);

  return (
    <>
      <section data-testid="daily-quote-card" aria-label="每日一句"
        className="flex w-full min-w-0 flex-col justify-between gap-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-sm font-semibold tracking-widest text-pink-600 dark:text-pink-400">
            <Quote aria-hidden className="size-5 rotate-180 fill-current" />
            每日一句
          </h2>
          {quotes.length > 1 && (
            <button type="button" onClick={nextQuote} aria-label="换一句"
              className="flex items-center gap-1.5 py-1 text-xs text-slate-600 dark:text-slate-300 hover:text-pink-500">
              <RotateCw className="size-3.5" aria-hidden />换一句
            </button>
          )}
        </div>
        <button type="button" onClick={quotes.length > 1 ? nextQuote : () => setShowModal(true)}
          aria-label={quotes.length > 1 ? "点击句子切换下一句" : "展开句子"}
          className="flex-1 w-full text-left">
          <span className="text-base md:text-lg lg:text-xl font-medium leading-relaxed text-slate-800 dark:text-slate-100 line-clamp-3 whitespace-pre-line break-words">
            {content}
          </span>
          {author && <span className="block mt-2 truncate text-right text-sm text-slate-600 dark:text-slate-300">— {author}</span>}
        </button>
        <div className="flex items-center justify-end gap-4 text-xs text-slate-600 dark:text-slate-300">
          {quotes.length > 1 && <span className="mr-auto" aria-label="句子序号">{currentIndex + 1} / {quotes.length}</span>}
          <button type="button" aria-label="查看每日一句" onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 py-1 hover:text-pink-500">
            <Expand aria-hidden className="size-3.5" />查看全文
          </button>
        </div>
      </section>

      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {showModal && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4"
              onClick={() => setShowModal(false)}
            >
              <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
              <motion.div
                role="dialog" aria-modal="true" aria-labelledby="daily-quote-title"
                initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(event) => event.stopPropagation()}
                className="relative w-full max-w-md max-h-[80dvh] break-words text-slate-800 dark:text-slate-100 overflow-y-auto glass-card p-6 md:p-8 shadow-2xl"
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h3 id="daily-quote-title" className="text-lg font-bold text-slate-900 dark:text-white">每日一句</h3>
                  <button type="button" onClick={() => setShowModal(false)} title="关闭" aria-label="关闭每日一句" autoFocus className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-slate-700/50 transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed whitespace-pre-line break-words">{content}</p>
                {author && <p className="mt-5 text-right text-sm text-slate-500 dark:text-slate-400 whitespace-pre-line break-words">— {author}</p>}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
