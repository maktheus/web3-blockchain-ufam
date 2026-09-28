import Link from "next/link";
import { notFound } from "next/navigation";
import LessonExperience from "../../../components/LessonExperience";
import { lessons } from "../../../data/lessons";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const lesson = lessons.find((item) => item.slug === params.slug);
  return {
    title: lesson ? `${lesson.title} | Aulas Web3 UFAM` : "Aula Web3 UFAM"
  };
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const lessonIndex = lessons.findIndex((item) => item.slug === params.slug);
  const lesson = lessons[lessonIndex];

  if (!lesson) {
    notFound();
  }

  const previous = lessons[lessonIndex - 1];
  const next = lessons[lessonIndex + 1];

  return (
    <main>
      <nav className="topNav">
        <Link href="/">Aulas Web3</Link>
        <span>{lesson.module}</span>
      </nav>
      <LessonExperience lesson={lesson} />
      <section className="pager">
        {previous ? <Link href={`/aulas/${previous.slug}`}>Aula anterior</Link> : <span />}
        <Link href="/">Voltar ao indice</Link>
        {next ? <Link href={`/aulas/${next.slug}`}>Proxima aula</Link> : <span />}
      </section>
    </main>
  );
}
