import { useParams, Link } from "react-router-dom";
import notesData from "../data/notesData";

function Subjects() {
  const { classId } = useParams();

 const data = notesData[classId] || {};

const isNested = classId === "11" || classId === "12";

const subjects = isNested
  ? Object.keys(data["Pre-Engineering"]) // default view for now
  : Object.keys(data);

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-10">
        Class {classId} Subjects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {subjects.map((subject) => (
          <Link
            key={subject}
            to={`/notes/${classId}/subject/${subject}`}
            className="p-6 bg-white shadow-md rounded-xl hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold">
              {subject}
            </h2>
            <p className="text-slate-500 mt-2">
              View Chapters →
            </p>
          </Link>
        ))}

      </div>

    </div>
  );
}

export default Subjects;