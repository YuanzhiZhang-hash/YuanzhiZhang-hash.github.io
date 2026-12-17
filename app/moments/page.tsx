"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Keep old bookmarks working on the local server and static hosting.
export default function LegacyMomentsPage() {
  const router = useRouter();
  useEffect(() => { router.replace("/topics/life"); }, [router]);
  return <Link href="/topics/life">前往生活随笔</Link>;
}
