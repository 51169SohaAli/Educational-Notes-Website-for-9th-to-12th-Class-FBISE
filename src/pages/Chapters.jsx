import { useParams } from "react-router-dom";
import notesData from "../data/notesData";
import Breadcrumbs from "../components/Breadcrumbs";

function Chapters() {
 const { classId, stream, subject } = useParams();

const chapters = stream
  ? notesData[classId]?.[stream]?.[subject] || []
  : notesData[classId]?.[subject] || [];
  console.log("Chapters loaded");
console.log({ classId, stream, subject });

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <Breadcrumbs />

      <h1 className="text-4xl font-bold mb-2">
        {subject
  .split("-")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ")}
      </h1>

      <p className="text-slate-600 mb-10">
        Class {classId} → {stream}
      </p>

      <div className="space-y-4">

        {chapters.length === 0 ? (
          <p className="text-slate-500">
            No chapters found.
          </p>
        ) : (
          chapters.map((item, index) => (
            <div
              key={index}
              className="p-5 bg-white shadow rounded-xl flex justify-between items-center"
            >
              <span className="font-medium">
                {item.chapter}
              </span>

              <button className="text-blue-600 hover:underline">
                Download PDF
              </button>
            </div>
          ))
        )}

      </div>

    </div>
  );
}

export default Chapters;