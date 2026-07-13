"use client";
import { use } from "react"; // নতুন ইমপোর্ট
import { notFound } from "next/navigation";
import Link from "next/link";

const products = [
  { id: 1, title: "Premium Headphones", price: 199, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", category: "Electronics", description: "High-quality sound with noise cancellation." },
  { id: 2, title: "Smart Watch", price: 299, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80", category: "Gadgets", description: "Track your fitness and stay connected." },
  { id: 3, title: "Wireless Mouse", price: 49, image: "https://images.unsplash.com/photo-1527864550417-7fd91051a443?w=500&q=80", category: "Accessories", description: "Ergonomic design for comfortable work." },
  { id: 4, title: "Mechanical Keyboard", price: 149, image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80", category: "Electronics", description: "Mechanical switches for the best typing experience." },
];

// params এর টাইপ Promise হিসেবে আপডেট করলাম
export default function ProductDetails({ params }: { params: Promise<{ id: string }> }) {
  
  // React.use() ব্যবহার করে params কে আনর‍্যাপ করলাম
  const { id } = use(params);

  // id দিয়ে প্রোডাক্ট খুঁজে বের করছি
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="bg-gray-100 rounded-3xl p-4">
          <img src={product.image} alt={product.title} className="w-full h-auto rounded-2xl" />
        </div>

        <div>
          <span className="text-blue-600 font-bold uppercase tracking-widest">{product.category}</span>
          <h1 className="text-4xl font-bold text-gray-900 mt-2">{product.title}</h1>
          <p className="text-gray-600 mt-6 text-lg leading-relaxed">{product.description}</p>
          <p className="text-3xl font-bold text-blue-700 mt-6">${product.price}</p>
          <Link href="/checkout">
            <button 
              className="mt-10 w-full md:w-auto bg-blue-900 text-white px-12 py-4 rounded-xl font-bold  transition text-lg"
            >
              Buy Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}