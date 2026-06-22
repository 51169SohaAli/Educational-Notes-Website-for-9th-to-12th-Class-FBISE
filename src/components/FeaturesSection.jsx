function FeaturesSection() {
  const features = [
    {
      title: "Free Notes",
      description: "Access complete FBISE notes for all classes.",
      icon: "📘",
    },
    {
      title: "Past Papers",
      description: "Practice with previous exam papers.",
      icon: "📝",
    },
    {
      title: "Easy Downloads",
      description: "Download PDFs with one click.",
      icon: "⬇️",
    },
    {
      title: "Updated Content",
      description: "Regularly updated study material.",
      icon: "⚡",
    },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold">
            Why Choose StudyNest?
          </h2>
          <p className="text-slate-600 mt-3">
            Everything students need in one place
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 text-center group"
            >

              <div className="text-5xl mb-4 group-hover:scale-110 transition">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold mb-2 text-slate-800">
                {item.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default FeaturesSection;