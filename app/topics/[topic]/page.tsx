import { topics } from "@/components/layout/navigation";
import TopicFeed from "@/components/posts/TopicFeed";

export const dynamicParams = false;

export function generateStaticParams() {
  return topics.map(({ key }) => ({ topic: key }));
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params;
  return <TopicFeed key={topic} topic={topic} />;
}
