export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold tracking-wide cursor-pointer">
          BookFinder
        </h1>

        {/* Links - now always visible for testing */}
        <div className="flex space-x-8">
          <a href="/" className="hover:text-gray-300 transition duration-200">
            Home
          </a>
          <a href="/search" className="hover:text-gray-300 transition duration-200">
            Search
          </a>
          <a href="/about" className="hover:text-gray-300 transition duration-200">
            About
          </a>
          <a href="/contact" className="hover:text-gray-300 transition duration-200">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
