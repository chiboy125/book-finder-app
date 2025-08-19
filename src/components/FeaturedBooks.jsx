export default function FeaturedBooks() {
  const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", img: "/images/book1.jpg" },
    { title: "1984", author: "George Orwell", img: "/images/book2.jpg" },
    { title: "To Kill a Mockingbird", author: "Harper Lee", img: "/images/book3.jpg" },
  ];

  return (
    <section className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold mb-12 text-center">Featured Books</h2>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {books.map((book, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden transform hover:-translate-y-1 hover:shadow-xl transition duration-300"
          >
            <img src={book.img} alt={book.title} className="w-full h-56 object-cover" />
            <div className="p-6">
              <h3 className="text-lg font-semibold">{book.title}</h3>
              <p className="text-gray-600">{book.author}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
