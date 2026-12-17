import {
  Home, PenLine, BookOpen, Map, FlaskConical, Users, Camera, Clock, User,
} from "lucide-react";

export const topics = [
  { key: "life", label: "生活随笔", icon: PenLine },
  { key: "reading", label: "读万卷书", icon: BookOpen },
  { key: "travel", label: "行万里路", icon: Map },
  { key: "research", label: "科研日常", icon: FlaskConical },
] as const;

export function topicForPost(post: { category: string; title: string }) {
  const match = topics.find(({ label }) => post.category?.startsWith(label));
  if (match) return match;
  // Older book notes may have been published without a category.
  if (!post.category && /《.+》/.test(post.title)) return topics[1];
  return topics[0];
}

export const navLinks = [
  { href: "/", label: "首页", icon: Home },
  ...topics.map(({ key, label, icon }) => ({ href: `/topics/${key}`, label, icon })),
  { href: "/friends", label: "友链", icon: Users },
  { href: "/photowall", label: "照片墙", icon: Camera },
  { href: "/timeline", label: "归档", icon: Clock },
  { href: "/about", label: "关于", icon: User },
];
