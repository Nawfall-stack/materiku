import { Link } from "react-router-dom";
import { subjects } from "../data/subjects";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-12">
        <p className="text-sm font-medium text-blue-600">
          PERSONAL LEARNING SPACE
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900">
          Ruang Belajar
        </h1>

        <p className="mt-3 max-w-xl text-slate-500">
          Kumpulan materi, ringkasan, dan presentasi perkuliahan dalam satu
          tempat.
        </p>
      </header>

      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Mata Kuliah</h2>
        <span className="text-sm text-slate-400">
          {subjects.length} mata kuliah
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, index) => (
          <Link
            key={subject.id}
            to={`/subjects/${subject.id}`}
            className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
          >
            <div className="mb-8 flex items-center justify-between">
              <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-500">
                {String(index + 1).padStart(2, "0")}
              </span>

              <span className="text-slate-400 transition group-hover:translate-x-[-4px]">
                ↗
              </span>
            </div>

            <h3 className="text-2xl font-bold text-slate-900">
              {subject.title}
            </h3>

            <p className="mt-1 text-sm font-medium text-blue-600">
              {subject.subtitle}
            </p>

            <p className="mt-4 text-sm leading-6 text-slate-500">
              {subject.description}
            </p>

            <div className="mt-7 border-t border-slate-100 pt-4 text-xs text-slate-400">
              {subject.lessons.length} materi tersedia
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
