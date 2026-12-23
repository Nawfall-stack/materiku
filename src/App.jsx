import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import SubjectPage from "./pages/SubjectPage";
import LessonPage from "./pages/LessonPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/subjects/:subjectId" element={<SubjectPage />} />
        <Route path="/subjects/:subjectId/:lessonId" element={<LessonPage />} />
      </Routes>
    </BrowserRouter>
  );
}
