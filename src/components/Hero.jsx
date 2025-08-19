export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-20 px-6 text-center flex flex-col items-center">
      <h1 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight">
        Discover Your Next Favorite Book
      </h1>
      <p className="text-lg md:text-xl mb-8 max-w-xl">
        Search millions of books instantly and explore the stories you’ll love.
      </p>

      {/* Search Bar */}
      <div className="w-full max-w-md flex shadow-lg rounded-lg overflow-hidden">
        <input
          type="text"
          placeholder="Search for books..."
          className="flex-grow px-4 py-3 text-gray-800 focus:outline-none"
        />
        <button className="bg-yellow-400 text-gray-900 px-6 font-semibold hover:bg-yellow-500 transition">
          Search
        </button>
      </div>
    </section>
  );
}
