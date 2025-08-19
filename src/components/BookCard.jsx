// src/components/BookCard.jsx
export default function BookCard({ title, author, image }) {
  return (
    <div className="bg-white shadow rounded p-4 hover:shadow-lg transition">
      <img
        src={image || "https://via.placeholder.com/150"}
        alt={title}
        className="w-full h-48 object-cover rounded"
      />
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="text-sm text-gray-500">{author}</p>
    </div>
  );
}
