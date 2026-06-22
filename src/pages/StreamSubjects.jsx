import { useParams, Link } from "react-router-dom";
import notesData from "../data/notesData";

function StreamSubjects() {

  const { classId, stream } = useParams();

  const subjects = notesData[classId]?.[stream] || {};

   console.log("StreamSubjects loaded");
console.log({ classId, stream });
  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900">
            Class {classId} - {stream.replace("-", " ")}
          </h1>

          <p className="text-slate-600 mt-4 text-lg">
            Select a subject
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {Object.keys(subjects).map((subject) => {

            const slug = subject.toLowerCase().replace(/\s/g, "-");

            return (
              <Link
                key={subject}
                to={`/notes/${classId}/streams/${stream}/${slug}`}
                className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all"
              >
                <h2 className="text-2xl font-semibold text-slate-800">
                  {subject}
                </h2>

                <p className="text-slate-500 mt-2">
                  View Chapters →
                </p>
              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default StreamSubjects;