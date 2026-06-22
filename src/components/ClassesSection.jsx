import { Link } from "react-router-dom";

function ClassesSection() {
  const classes = [
    { name: "Class 9", id: "9", color: "from-blue-500 to-blue-700" },
    { name: "Class 10", id: "10", color: "from-green-500 to-green-700" },
    { name: "Class 11", id: "11", color: "from-purple-500 to-purple-700" },
    { name: "Class 12", id: "12", color: "from-red-500 to-red-700" },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          Choose Your Class
        </h2>

        <p className="text-center text-slate-600 mb-12">
          Select your class to access notes and study material
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {classes.map((cls) => (
            <Link
              key={cls.id}
              to={`/notes/${cls.id}`}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

                {/* Gradient Background */}
                <div className={`h-40 bg-gradient-to-r ${cls.color}`} />

                {/* Content */}
                <div className="p-6 bg-white">
                  <h3 className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition">
                    {cls.name}
                  </h3>

                  <p className="text-slate-500 mt-2">
                    Explore notes →
                  </p>
                </div>

              </div>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
}

export default ClassesSection;