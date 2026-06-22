import { Link, useParams } from "react-router-dom";

function Breadcrumb() {
  const { classId, stream, subject } = useParams();

  const format = (text) => {
    if (!text) return "";
    return text
      .split("-")
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <div className="text-sm text-slate-500 mb-6 flex flex-wrap gap-2">

      <Link to="/" className="hover:text-blue-600">
        Home
      </Link>

      <span>→</span>

      <Link to="/notes" className="hover:text-blue-600">
        Notes
      </Link>

      {classId && (
        <>
          <span>→</span>
          <Link to={`/notes/${classId}`} className="hover:text-blue-600">
            Class {classId}
          </Link>
        </>
      )}

      {stream && (
        <>
          <span>→</span>
          <Link to={`/notes/${classId}/${stream}`} className="hover:text-blue-600">
            {format(stream)}
          </Link>
        </>
      )}

      {subject && (
        <>
          <span>→</span>
          <span className="text-slate-700 font-medium">
            {format(subject)}
          </span>
        </>
      )}

    </div>
  );
}

export default Breadcrumb;