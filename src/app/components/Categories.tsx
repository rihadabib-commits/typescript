export default function Categories() {
  const categories = ["Electronics", "Fashion", "Home & Kitchen", "Accessories"];

  return (
    <section className="container mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold mb-6">Shop by Category</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div key={cat} className="bg-gray-100 p-6 rounded-2xl text-center font-semibold hover:bg-blue-600 hover:text-white transition cursor-pointer">
            {cat}
          </div>
        ))}
      </div>
    </section>
  );
}