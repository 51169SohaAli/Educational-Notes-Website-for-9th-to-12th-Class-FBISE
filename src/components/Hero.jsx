import heroIllustration from "../assets/images/undraw_online-learning_tgmv.svg";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative bg-gradient-to-b from-slate-50 to-white">
      
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-12 pb-24">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <div className="text-center lg:text-left">

            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
              FBISE Study Platform
            </span>

            <h1 className="text-5xl lg:text-6xl font-bold mt-6 leading-tight text-slate-900">
              Learn Smarter with
              <span className="text-blue-600"> StudyNest</span>
            </h1>

            <p className="mt-6 text-lg text-slate-600 leading-relaxed">
              Access organized notes, past papers, and study material
              for Classes 9 to 12 — all in one clean platform designed
              for students.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

  <Link
    to="/notes"
    className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
  >
    Browse Notes
  </Link>

  <Link
    to="/pastpapers"
    className="border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-100 transition"
  >
    Past Papers
  </Link>

</div>

            {/* Highlights */}
<div className="mt-12 grid grid-cols-3 gap-6">

  <div>
    <h3 className="text-xl font-semibold text-slate-800">
      📘 Notes
    </h3>
    <p className="text-slate-600 text-sm mt-1">
      Chapter-wise study material
    </p>
  </div>

  <div>
    <h3 className="text-xl font-semibold text-slate-800">
      📝 Papers
    </h3>
    <p className="text-slate-600 text-sm mt-1">
      Past paper preparation
    </p>
  </div>

  <div>
    <h3 className="text-xl font-semibold text-slate-800">
      🎯 FBISE
    </h3>
    <p className="text-slate-600 text-sm mt-1">
      Classes 9 to 12
    </p>
  </div>

</div>

          </div>


          {/* RIGHT SIDE */}
<div className="relative flex justify-center">
  <img
    src={heroIllustration}
    alt="Students studying"
    className="w-[110%] max-w-none"
  />
</div>

        </div>

      </div>
    </section>
  );
}

export default Hero;