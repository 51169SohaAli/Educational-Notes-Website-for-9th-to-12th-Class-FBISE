import { Link, useParams } from "react-router-dom";

function Streams() {
  const { classId } = useParams();

  const streams = [
    { name: "Pre-Engineering", slug: "Pre-Engineering", desc: "Math, Physics, Chemistry" },
    { name: "Pre-Medical", slug: "Pre-Medical", desc: "Biology, Physics, Chemistry" },
    { name: "ICS", slug: "ICS", desc: "Computer / Stats options" },
  ];

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold text-center mb-12">
          Class {classId}
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {streams.map((stream) => (
            <Link
              key={stream.slug}
              to={`/notes/${classId}/streams/${stream.slug}`}
              className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition"
            >
              <h2 className="text-2xl font-semibold">
                {stream.name}
              </h2>

              <p className="text-slate-500 mt-2">
                {stream.desc}
              </p>

            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Streams;