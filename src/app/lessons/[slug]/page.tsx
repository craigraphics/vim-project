import { LessonView } from "@/components/LessonView";
import { lessons } from "@/lessons/registry";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <LessonView slug={slug} />;
}
