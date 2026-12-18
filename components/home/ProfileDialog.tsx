"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, ChevronRight, Copy, Mail, MessageCircle, X } from "lucide-react";
import { topics } from "@/components/layout/navigation";
import { useSiteConfig } from "@/components/providers/SiteConfigProvider";

export type ProfilePanel = "articles" | "email" | "wechat";

export default function ProfileDialog({ panel, onClose }: {
  panel: ProfilePanel;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { social } = useSiteConfig();
  const title = { articles: "文章分类", email: "邮箱地址", wechat: "微信号" }[panel];
  const [copyState, setCopyState] = useState<"ready" | "copied" | "manual">("ready");
  const value = panel === "articles" ? "" : social[panel];
  const Icon = panel === "email" ? Mail : MessageCircle;

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
      node.close();
    };
  }, []);

  async function copyContact() {
    try {
      await navigator.clipboard.writeText(value);
      setCopyState("copied");
    } catch {
      setCopyState("manual");
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="profile-dialog-title"
      onClose={event => { if (!event.currentTarget.open) onClose(); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-white/40 dark:border-white/10 bg-white/95 dark:bg-slate-900/95 p-0 text-slate-800 dark:text-slate-100 shadow-2xl backdrop:bg-slate-950/45 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-6">
        <header className="mb-5 flex items-center justify-between">
          <h2 id="profile-dialog-title" className="text-xl font-bold">{title}</h2>
          <button type="button" aria-label="关闭" onClick={() => dialog.current?.close()}
            className="-m-2 grid size-11 cursor-pointer place-items-center rounded-full hover:bg-slate-500/10 text-slate-500 dark:text-slate-300">
            <X aria-hidden className="size-5" />
          </button>
        </header>
        {panel === "articles" ? (
          <nav aria-label="选择文章分类" className="grid grid-cols-1 min-[370px]:grid-cols-2 gap-3">
            {topics.map(({ key, label, icon: TopicIcon }) => (
              <Link key={key} href={`/topics/${key}`} prefetch={false}
                onNavigate={() => dialog.current?.close()}
                className="group flex items-center gap-2 rounded-2xl bg-slate-100 dark:bg-white/5 px-3 sm:px-4 py-5 hover:bg-sky-100 dark:hover:bg-sky-500/15 transition-colors">
                <TopicIcon aria-hidden className="size-5 shrink-0 text-sky-600 dark:text-sky-400" />
                <span className="whitespace-nowrap text-sm font-medium sm:text-base">{label}</span>
                <ChevronRight aria-hidden className="ml-auto size-4 text-slate-400 group-hover:text-sky-500" />
              </Link>
            ))}
          </nav>
        ) : (
          <>
            <div className="flex items-center gap-3 rounded-2xl bg-slate-100 dark:bg-white/5 p-4">
              <Icon aria-hidden className={`size-6 shrink-0 ${panel === "email" ? "text-sky-500" : "text-emerald-500"}`} />
              <span className="min-w-0 select-all break-all text-base sm:text-lg font-medium" style={{ WebkitUserSelect: "all" }}>{value}</span>
            </div>
            <div className="mt-5 flex flex-wrap justify-end gap-3">
              {panel === "email" && (
                <a href={`mailto:${value}`} className="inline-flex min-h-11 items-center rounded-xl px-4 text-sm hover:bg-slate-500/10">
                  写邮件
                </a>
              )}
              <button type="button" onClick={copyContact} aria-live="polite"
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-4 text-sm font-medium">
                {copyState === "copied" ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
                {copyState === "copied" ? "已复制" : `复制${title}`}
              </button>
            </div>
            {copyState === "manual" && (
              <p role="status" className="mt-3 text-sm text-slate-600 dark:text-slate-300">请选中上方的{title}，手动复制。</p>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}
