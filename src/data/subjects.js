export const subjects = [
  {
    id: "fiqh",
    title: "الفقه الإسلامي",
    subtitle: "Fiqih",
    description: "Kajian fiqih dan perbandingan pendapat para ulama.",
    color: "blue",
    lessons: [
      {
        id: "zakat",
        title: "كتاب الزكاة",
        subtitle: "Bab Zakat",
        description: "Pembahasan zakat dalam Bidayatul Mujtahid.",
        slides: 5,
        path: "/subjects/fiqh/zakat",
      },
    ],
  },
  {
    id: "aqidah",
    title: "العقيدة الإسلامية",
    subtitle: "Akidah",
    description: "Kajian akidah berdasarkan pemahaman Ahlus Sunnah.",
    color: "violet",
    lessons: [
      {
        id: "wasithiyah",
        title: "العقيدة الواسطية",
        subtitle: "Al-Aqidah Al-Wasitiyyah",
        description: "Kajian pokok-pokok akidah.",
        slides: 0,
        path: null,
      },
    ],
  },
  {
    id: "tafsir",
    title: "أصول التفسير",
    subtitle: "Ushul Tafsir",
    description: "Kaidah dan dasar-dasar ilmu tafsir.",
    color: "emerald",
    lessons: [],
  },
  {
    id: "hadits",
    title: " الحديث",
    subtitle: "Hadits",
    description: "Kajian ilmu hadits dan kaidahnya.",
    color: "amber",
    lessons: [],
  },
];

export const findSubject = (id) =>
  subjects.find((subject) => subject.id === id);

export const findLesson = (subjectId, lessonId) =>
  findSubject(subjectId)?.lessons.find((lesson) => lesson.id === lessonId);
