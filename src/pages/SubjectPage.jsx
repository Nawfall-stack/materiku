import { Link, useParams } from "react-router-dom";
import { findSubject } from "../data/subjects";

export default function SubjectPage() {
  const { subjectId } = useParams();
  const subject = findSubject(subjectId);

  if (!subject) {
    return <div className="p-10">Mata kuliah tidak ditemukan.</div>;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <Link to="/" className="text-sm text-slate-400 hover:text-blue-600">
        ← Kembali ke Index
      </Link>

      <header className="mb-10 mt-8">
        <p className="text-sm font-medium text-blue-600">MATA KULIAH</p>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">
          {subject.title}
        </h1>
        <p className="mt-3 text-slate-500">{subject.description}</p>
      </header>

      <h2 className="mb-5 font-semibold text-slate-800">Daftar Materi</h2>

      <div className="space-y-3">
        {subject.lessons.map((lesson, index) => (
          <Link
            key={lesson.id}
            to={lesson.path || "#"}
            className={`flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition ${
              lesson.path
                ? "hover:border-blue-300 hover:shadow-sm"
                : "cursor-not-allowed opacity-50"
            }`}
            onClick={(event) => {
              if (!lesson.path) event.preventDefault();
            }}
          >
            <div className="flex items-center gap-4">
              <span className="text-sm text-slate-400">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="font-semibold text-slate-900">{lesson.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {lesson.description}
                </p>
              </div>
            </div>

            <span className="text-sm text-slate-400">
              {lesson.slides ? `${lesson.slides} slides →` : "Segera"}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
