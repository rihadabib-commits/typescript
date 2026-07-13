// "use client";
// import { useState, useEffect } from "react";

// export default function ManageOrders() {
//   const [orders, setOrders] = useState<any[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const res = await fetch("http://localhost:5000/api/orders");
//         const data = await res.json();
//         setOrders(data);
//       } catch (error) {
//         console.error("Error fetching orders:", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchOrders();
//   }, []);

//   if (loading) return <div className="p-6">Loading orders...</div>;

//   return (
//     <div className="space-y-6">
//       <h2 className="text-2xl font-bold">Manage Orders</h2>

//       <div className="bg-white p-6 rounded-2xl shadow-sm border">
//         <table className="w-full text-left">
//           <thead>
//             <tr className="text-gray-400 border-b">
//               <th className="pb-4 font-medium">Order ID</th>
//               <th className="pb-4 font-medium">Customer Email</th>
//               <th className="pb-4 font-medium">Date</th>
//               <th className="pb-4 font-medium">Amount</th>
//               <th className="pb-4 font-medium">Status</th>
//               <th className="pb-4 font-medium text-right">Action</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y">
//             {orders.map((order) => (
//               <tr key={order._id}>
//                 <td className="py-4 font-semibold text-blue-600">{order._id.slice(-6)}</td>
//                 <td className="py-4 text-gray-700">{order.email}</td>
//                 <td className="py-4 text-gray-500">
//                   {new Date(order.createdAt).toLocaleDateString()}
//                 </td>
//                 <td className="py-4 font-bold">৳{order.price}</td>
//                 <td className="py-4">
//                   <span className={`px-3 py-1 rounded-full text-xs font-bold ${
//                     order.status === "Pending" ? "bg-yellow-100 text-yellow-700" :
//                     order.status === "Delivered" ? "bg-green-100 text-green-700" :
//                     "bg-blue-100 text-blue-700"
//                   }`}>
//                     {order.status}
//                   </span>
//                 </td>
//                 <td className="py-4 text-right">
//                   <button className="bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-semibold transition">
//                     View
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

"use client";
import { useState, useEffect } from "react";

export default function ManageOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ডাটা ফেচ করা
  useEffect(() => {
    fetch("http://localhost:5000/api/orders")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // ডিলিট ফাংশন
  const handleDelete = async (orderId: string) => {
    if (!confirm("Are you sure you want to delete this order?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/orders/${orderId}`, {
        method: "DELETE",
      });

      if (res.ok) {
        // ডিলিট সফল হলে স্টেট থেকে রিমুভ করা
        setOrders(orders.filter((order) => order._id !== orderId));
      }
    } catch (error) {
      console.error("Error deleting order:", error);
    }
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Manage Orders</h2>
      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        <table className="w-full text-left">
          {/* ... Table Header আগের মতোই থাকবে ... */}
          <tbody className="divide-y">
            {orders.map((order) => (
              <tr key={order._id}>
                <td className="py-4 font-semibold text-blue-600">{order._id.slice(-6)}</td>
                <td className="py-4 text-gray-700">{order.email}</td>
                <td className="py-4 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</td>
                <td className="py-4 font-bold">৳{order.price}</td>
                <td className="py-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-700">
                    {order.status}
                  </span>
                </td>
                <td className="py-4 text-right">
                  <button 
                    onClick={() => handleDelete(order._id)}
                    className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-2 rounded-lg text-sm font-semibold transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}