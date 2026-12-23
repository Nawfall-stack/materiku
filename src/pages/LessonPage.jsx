import { Link, useParams } from "react-router-dom";
import { findSubject, findLesson } from "../data/subjects";
import { zakatSlides } from "../data/zakat";
import RevealDeck from "../components/RevealDeck";

export default function LessonPage() {
  const { subjectId, lessonId } = useParams();

  const subject = findSubject(subjectId);
  const lesson = findLesson(subjectId, lessonId);

  if (!subject || !lesson) {
    return <div className="p-10">Materi tidak ditemukan.</div>;
  }

  if (subjectId === "fiqh" && lessonId === "zakat") {
    return (
      <>
        <div className="absolute left-5 top-5 z-50">
          <Link
            to={`/subjects/${subjectId}`}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600 shadow-sm hover:bg-slate-50"
          >
            ← Kembali ke Fiqih
          </Link>
        </div>

        <RevealDeck slides={zakatSlides} />
      </>
    );
  }

  return <div className="p-10">Materi belum tersedia.</div>;
}
