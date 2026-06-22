import { useLocation, Link } from "react-router-dom";
import notesData from "../data/notesData";

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

function Search() {
  const query = useQuery().get("q")?.toLowerCase() || "";

  let results = [];

  Object.entries(notesData).forEach(([classId, subjects]) => {
    Object.entries(subjects).forEach(([subject, chapters]) => {
      chapters.forEach((ch) => {
        if (
          ch.chapter.toLowerCase().includes(query) ||
          subject.toLowerCase().includes(query)
        ) {
          results.push({
            classId,
            subject,
            chapter: ch.chapter,
          });
        }
      });
    });
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-4xl font-bold mb-8">
        Search Results
      </h1>

      {results.length === 0 ? (
        <p className="text-slate-600">No results found.</p>
      ) : (
        <div className="space-y-4">

          {results.map((item, index) => (
            <Link
              key={index}
              to={`/notes/${item.classId}/${item.subject}`}
              className="block p-5 bg-white shadow rounded-xl hover:shadow-lg transition"
            >
              <h2 className="font-semibold">
                {item.chapter}
              </h2>

              <p className="text-slate-500 text-sm">
                Class {item.classId} → {item.subject}
              </p>
            </Link>
          ))}

        </div>
      )}

    </div>
  );
}

export default Search;