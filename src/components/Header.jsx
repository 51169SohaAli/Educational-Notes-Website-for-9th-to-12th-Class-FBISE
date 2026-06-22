import { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "../components/SearchBar";

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
  <span className="text-3xl">🎓</span>
  <span className="text-2xl font-bold text-blue-600">
    StudyNest
  </span>
</Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">

          <Link to="/" className="hover:text-blue-600">
            Home
          </Link>

          <Link to="/notes" className="hover:text-blue-600">
            Notes
          </Link>

          <Link to="/pastpapers" className="hover:text-blue-600">
            Past Papers
          </Link>

          <Link to="/contact" className="hover:text-blue-600">
            Contact
          </Link>

          <SearchBar />

        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

      </nav>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-4 space-y-3">

          <Link to="/" onClick={() => setOpen(false)} className="block">
            Home
          </Link>

          <Link to="/notes" onClick={() => setOpen(false)} className="block">
            Notes
          </Link>

          <Link to="/pastpapers" onClick={() => setOpen(false)} className="block">
            Past Papers
          </Link>

          <Link to="/contact" onClick={() => setOpen(false)} className="block">
            Contact
          </Link>

          <SearchBar />

        </div>
      )}
    </header>
  );
}

export default Header;