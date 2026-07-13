import Hero from "./Hero";
import ProductCard from "./ProductCard";

export default function ProductList() {


    const products = [
  { 
    id: 1, 
    title: "Premium Headphones", 
    price: 199, 
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
    category: "Electronics",
    description: "High-quality sound with noise cancellation." 
  },
  { 
    id: 2, 
    title: "Smart Watch", 
    price: 299, 
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
    category: "Gadgets",
    description: "Track your fitness and stay connected." 
  },
  { 
    id: 3, 
    title: "Wireless Mouse", 
    price: 49, 
    image: "https://images.unsplash.com/photo-1527864550417-7fd91051a443?w=500&q=80",
    category: "Accessories",
    description: "Ergonomic design for comfortable work." 
  },
  { 
    id: 4, 
    title: "Mechanical Keyboard", 
    price: 149, 
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80",
    category: "Electronics",
    description: "Clicky switches for the best typing experience." 
  },
];
    

  return (
    
    <section className="bg-white container mx-auto px-6 py-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-10">Featured Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
       {products.map((product) => (
  <ProductCard 
    key={product.id}
    id={product.id} // এই লাইনটি মিস ছিল!
    title={product.title}
    price={product.price}
    image={product.image}
    category={product.category}
    description={product.description}
  />
        ))}
      </div>
    </section>
  );
}