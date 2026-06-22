function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-10">

          <div>
            <h3 className="text-2xl font-bold mb-4">
              StudyNest
            </h3>

            <p className="text-slate-300">
              Notes, past papers, and study resources
              for FBISE students from Class 9 to 12.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">
              Quick Links
            </h4>

            <ul className="space-y-2 text-slate-300">
              <li>Home</li>
              <li>Notes</li>
              <li>Past Papers</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">
              Resources
            </h4>

            <ul className="space-y-2 text-slate-300">
              <li>Class 9 Notes</li>
              <li>Class 10 Notes</li>
              <li>Class 11 Notes</li>
              <li>Class 12 Notes</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-700 mt-10 pt-6 text-center text-slate-400">
          © 2026 StudyNest. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;