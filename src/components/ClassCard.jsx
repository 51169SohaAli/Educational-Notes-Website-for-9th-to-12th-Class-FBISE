import { Link } from "react-router-dom";

function ClassCard({ title, path, classId }) {
  const handlePath = () => {
    if (classId === 11 || classId === 12) {
      return `/notes/${classId}/streams`;
    }
    return `/notes/${classId}`;
  };

  return (
    <Link
      to={handlePath()}
      className="block bg-white rounded-2xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
    >
      <h2 className="text-2xl font-bold text-slate-800">
        {title}
      </h2>

      <p className="text-slate-500 mt-2">
        Explore Notes →
      </p>
    </Link>
  );
}

export default ClassCard;