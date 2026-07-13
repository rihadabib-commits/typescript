"use client";
import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

function CheckoutForm() {
  const searchParams = useSearchParams();
  const title = searchParams.get("title") || "Product";
  const price = searchParams.get("price") || "0";

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
  });

  const handleConfirmOrder = async () => {
    const orderData = {
      ...formData,
      productTitle: title,
      price: parseFloat(price),
      status: "Pending",
      createdAt: new Date(),
    };

    try {
      const res = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        alert("✅ Order placed successfully!");
      } else {
        alert("❌ Failed to place order.");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>
        <div className="grid md:grid-cols-3 gap-8">
          {/* বিলিং ফর্ম */}
          <div className="md:col-span-2 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Shipping Details</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" onChange={(e) => setFormData({...formData, firstName: e.target.value})} className="w-full p-4 rounded-xl border border-gray-200" />
                  <input type="text" placeholder="Last Name" onChange={(e) => setFormData({...formData, lastName: e.target.value})} className="w-full p-4 rounded-xl border border-gray-200" />
                </div>
                <input type="email" placeholder="Email Address" onChange={(e) => setFormData({...formData, email: e.target.value})} className="w-full p-4 rounded-xl border border-gray-200" />
                <input type="text" placeholder="Shipping Address" onChange={(e) => setFormData({...formData, address: e.target.value})} className="w-full p-4 rounded-xl border border-gray-200" />
              </div>
            </div>
          </div>

          {/* অর্ডারের সারাংশ */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit sticky top-6">
            <h2 className="text-xl font-bold mb-6 text-gray-800">Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-gray-600">
                <span>Product: {title}</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-xl font-bold text-gray-900">
                <span>Total</span>
                <span className="text-blue-600">${price}</span>
              </div>
            </div>
            <button 
              onClick={handleConfirmOrder}
              className="w-full mt-8 bg-blue-900 text-white py-4 rounded-xl font-bold transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg"
            >
              Confirm Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Next.js এর Suspense বাউন্ডারি যোগ করতে হয় useSearchParams এর জন্য
export default function CheckoutPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <CheckoutForm />
    </Suspense>
  );
}