
 import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-indigo-600 text-white p-4">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        <h1 className="text-xl font-bold">MyApp</h1>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="hover:text-gray-200">Home</Link>
          <Link to="/about" className="hover:text-gray-200">About</Link>
          <Link to="/contact" className="hover:text-gray-200">Contact</Link>
          <Link to="/signup" className="hover:text-gray-200">Sign Up</Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden block"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden mt-2 space-y-2">
          <Link to="/" className="block hover:bg-indigo-500 p-2 rounded">Home</Link>
          <Link to="/about" className="block hover:bg-indigo-500 p-2 rounded">About</Link>
          <Link to="/contact" className="block hover:bg-indigo-500 p-2 rounded">Contact</Link>
          <Link to="/signup" className="block hover:bg-indigo-500 p-2 rounded">Sign Up</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
