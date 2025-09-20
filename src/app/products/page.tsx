import Header from "../components/Header";

export default function ProductsPage() {
  const products = [
    { id: 1, name: "Running Shoes", price: "$50", img: "/ss.jpg" },
    { id: 2, name: "Casual Sneakers", price: "$70", img: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f" },
    { id: 3, name: "Formal Shoes", price: "$90", img: "/sss.jpg" },
  ];

  return (
    <main>
      <Header />
      <section className="py-12 px-6">
        <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition">
              <img src={product.img} alt={product.name} className="w-full h-64 object-cover" />
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold">{product.name}</h3>
                <p className="text-gray-600">{product.price}</p>
                <button className="mt-3 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
