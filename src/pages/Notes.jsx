import ClassCard from "../components/ClassCard";

function Notes() {
  const classes = [9, 10, 11, 12];

  return (
    <section className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-slate-900">
            Select Your Class
          </h1>

          <p className="text-slate-600 mt-4 text-lg">
            Choose your class to access notes and study resources.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {classes.map((classNumber) => (
            <ClassCard
              key={classNumber}
              classId={classNumber}
              title={`Class ${classNumber}`}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Notes;