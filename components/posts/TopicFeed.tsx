"use client";

import { useEffect, useState } from "react";
import { BookOpen, Loader2 } from "lucide-react";
import { getPosts, type PostItem } from "@/app/api";
import { topics, topicForPost } from "@/components/layout/navigation";
import PostCard from "./PostCard";

export default function TopicFeed({ topic }: { topic: string }) {
  const current = topics.find(item => item.key === topic)!;
  const Icon = current.icon;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 md:py-12">
      <header className="mb-6 md:mb-8">
        <h1 className="flex gap-2.5 items-center text-xl md:text-3xl font-bold text-slate-800 dark:text-slate-100">
          <Icon aria-hidden className="size-5 md:size-7 text-sky-500" />
          {current.label}
        </h1>
      </header>
      <Articles topic={topic} />
    </div>
  );
}

function Articles({ topic }: { topic: string }) {
  const [rows, setRows] = useState<PostItem[] | null>(null);
  const [limit, setLimit] = useState(12);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let active = true;
    async function load() {
      // Match the public category names, including older names and uncategorized notes.
      const posts: PostItem[] = [];
      const size = 100;
      for (let page = 1; active; page++) {
        const batch = await getPosts({ status: "published", page, size });
        posts.push(...batch.filter(post => topicForPost(post).key === topic));
        if (batch.length < size) break;
      }
      if (active) setRows(posts);
    }
    load().catch(() => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [topic]);

  if (failed) return <p role="alert" className="text-center py-20">文章加载失败，请刷新重试。</p>;
  if (!rows) return <Loader2 aria-label="加载中" className="mx-auto my-24 size-7 text-sky-500 animate-spin" />;
  if (!rows.length) return (
    <div className="text-center py-20 text-slate-500 dark:text-slate-400">
      <BookOpen className="size-10 mx-auto mb-3 opacity-50" />暂无文章
    </div>
  );
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {rows.slice(0, limit).map((post, index) => <PostCard key={post.id} post={post} index={index % 12} />)}
      </div>
      {limit < rows.length && (
        <button className="glass-card block mx-auto mt-8 px-6 py-3" onClick={() => setLimit(limit + 12)}>加载更多</button>
      )}
    </>
  );
}
