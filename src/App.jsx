import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Notes from "./pages/Notes";
import Subjects from "./pages/Subjects";
import Chapters from "./pages/Chapters";
import Search from "./pages/Search";
import Streams from "./pages/Streams";
import StreamSubjects from "./pages/StreamSubjects";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />

<Route path="/notes" element={<Notes />} />

{/* 9th & 10th */}
<Route path="/notes/:classId" element={<Subjects />} />
<Route path="/notes/:classId/subject/:subject" element={<Chapters />} />

{/* 11th & 12th */}
<Route path="/notes/:classId/streams" element={<Streams />} />
<Route
  path="/notes/:classId/streams/:stream"
  element={<StreamSubjects />}
/>
<Route
  path="/notes/:classId/streams/:stream/:subject"
  element={<Chapters />}
/>

<Route path="/search" element={<Search />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;