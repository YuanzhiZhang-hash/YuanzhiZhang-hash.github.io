"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Clock, Eye, Heart } from "lucide-react";
import home from "@/data/home.json";
import { useSiteConfig } from "@/components/providers/SiteConfigProvider";

function relativeDate(dateStr: string | null): string {
  if (!dateStr) return "";
  const now = new Date();
  const d = new Date(dateStr);
  const diff = now.getTime() - d.getTime();
  const days = Math.floor(diff / 86400000);
  if (days < 1) return "今天";
  if (days < 2) return "昨天";
  if (days < 7) return `${days}天前`;
  return d.toLocaleDateString("zh-CN", { month: "short", day: "numeric" });
}

export default function LatestPostsCarousel() {
  const siteConfig = useSiteConfig();
  const posts = home.posts;
  const [ready,setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const date = (value:string | null) => ready ? relativeDate(value) : value?.slice(0,10);

  if (!posts.length) {
    return (
      <div className="rounded-3xl bg-white/40 dark:bg-slate-800/50 backdrop-blur-md border border-white/40 dark:border-white/10 shadow-xl min-h-[220px] flex flex-col items-center justify-center gap-3 text-slate-400 dark:text-slate-500">
        <BookOpen className="w-10 h-10 opacity-40" />
        <span className="text-sm">暂无文章</span>
      </div>
    );
  }

  const hero = posts[0];
  const rest = posts.slice(1);

  return (
    <div className="flex flex-col gap-3 md:gap-4 h-full">
      {/* Hero 大图 */}
      <Link prefetch={false}
        href={`/posts/${hero.slug}`}
        className="relative flex-1 min-h-[208px] md:min-h-[280px] lg:min-h-[300px] rounded-3xl overflow-hidden group cursor-pointer"
      >
        <Image
          src={hero.cover || siteConfig.defaultPostCover}
          alt={hero.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 66vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

        {/* 底部信息 */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="text-xl md:text-2xl font-bold text-white mb-1.5 line-clamp-1">
            {hero.title}
          </h3>
          <p className="text-white/70 text-sm line-clamp-1 mb-2">
            {hero.description}
          </p>
          <div className="flex items-center gap-4 text-white/80 text-xs">
            <span>{date(hero.published_at)}</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" /> {hero.reading_time} 分钟
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" /> {hero.views}
            </span>
            <span className="flex items-center gap-1">
              <Heart className="w-3 h-3" /> {hero.likes}
            </span>
          </div>
        </div>
      </Link>

      {/* 小卡片行 */}
      {rest.length > 0 && (
        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {rest.map((post) => (
            <Link prefetch={false}
              key={post.id}
              href={`/posts/${post.slug}`}
              className="relative rounded-2xl overflow-hidden group cursor-pointer h-32 md:h-[152px] lg:h-[180px]"
            >
              <Image
                src={post.cover || siteConfig.defaultPostCover}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 767px) 33vw, (max-width: 1152px) 22vw, 228px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
              <div className="absolute inset-0 p-2 md:p-3 lg:p-4 flex flex-col justify-end gap-1.5">
                <h4 className="text-xs md:text-sm lg:text-base leading-snug font-bold text-white line-clamp-3 lg:line-clamp-2 break-words">
                  {post.title}
                </h4>
                <span className="text-[10px] md:text-xs text-white/80">
                  {date(post.published_at)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
