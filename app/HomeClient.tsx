"use client";

import dynamic from "next/dynamic";
import ProfileCard from "@/components/home/ProfileCard";

import LatestPostsCarousel from "@/components/home/LatestPostsCarousel";
import PhotoWallPreview from "@/components/home/PhotoWallPreview";
const SiteDashboard = dynamic(() => import("@/components/widgets/SiteDashboard"), { ssr: false });

export default function HomeClient({
  postCount,
  photoCount,
}: {
  postCount: number;
  photoCount: number;
}) {
  return (
    <div className="w-full max-w-6xl mx-auto py-6 md:py-12 px-4 sm:px-10 relative z-10">
      <main className="flex flex-col gap-4 md:gap-6 w-full">
        {/* 每日一句与个人信息 */}
        <div>
          <ProfileCard postCount={postCount} photoCount={photoCount} />
        </div>

        {/* 照片墙与最新文章 */}
        <div>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 w-full items-stretch">
            <div className="md:col-span-4 h-full">
              <PhotoWallPreview />
            </div>
            <div className="md:col-span-8 min-w-0">
              <LatestPostsCarousel />
            </div>
          </div>
        </div>

        {/* 底部数据面板 */}
        <div>
          <div className="w-full">
            <SiteDashboard />
          </div>
        </div>
      </main>
    </div>
  );
}
