// "use client";



// import { useState } from "react";
// // ফাইলের নাম যদি EditProfileModal.tsx হয়, তাহলে ইমপোর্ট হবে:
// import EditProfileModal from "../EditProfileModal/EditProfileModal";

// // 🔧 Demo data — replace with dynamic data from the database later
// const initialUserInfo = {
//   name: "Nahid Hasan",
//   email: "user@gmail.com",
//   joined: "January 2026",
// };

// const demoOrders = [
//   {
//     id: "ORD-1001",
//     date: "July 10, 2026",
//     items: "Wireless Mouse, USB Cable",
//     total: 1250,
//     status: "Delivered",
//   },
//   {
//     id: "ORD-1002",
//     date: "July 8, 2026",
//     items: "Bluetooth Headphone",
//     total: 3200,
//     status: "Processing",
//   },
//   {
//     id: "ORD-1003",
//     date: "July 1, 2026",
//     items: "T-Shirt, Cap",
//     total: 950,
//     status: "Cancelled",
//   },
// ];

// function statusStyle(status: string) {
//   switch (status) {
//     case "Delivered":
//       return "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200";
//     case "Processing":
//       return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
//     case "Cancelled":
//       return "bg-red-50 text-red-700 ring-1 ring-red-200";
//     default:
//       return "bg-gray-50 text-gray-700 ring-1 ring-gray-200";
//   }
// }

// function statusDot(status: string) {
//   switch (status) {
//     case "Delivered":
//       return "bg-emerald-500";
//     case "Processing":
//       return "bg-amber-500";
//     case "Cancelled":
//       return "bg-red-500";
//     default:
//       return "bg-gray-400";
//   }
// }

// export default function OverviewPage() {
//   const [userInfo, setUserInfo] = useState(initialUserInfo);
//   const [editOpen, setEditOpen] = useState(false);

//   const totalSpent = demoOrders
//     .filter((o) => o.status !== "Cancelled")
//     .reduce((sum, o) => sum + o.total, 0);

//   return (
//     <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6">
//       <div className="max-w-5xl mx-auto space-y-6">

//         {/* Profile Header */}
//         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex flex-col sm:flex-row sm:items-center gap-6">
//           <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold shrink-0">
//             {userInfo.name.charAt(0)}
//           </div>
//           <div className="flex-1">
//             <h1 className="text-2xl font-extrabold text-gray-900">{userInfo.name}</h1>
//             <p className="text-gray-500 text-sm mt-1">{userInfo.email}</p>
//             <p className="text-gray-400 text-xs mt-1">Member since {userInfo.joined}</p>
//           </div>
//           <div className="flex gap-3">
//             <button
//               onClick={() => setEditOpen(true)}
//               className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition"
//             >
//               Edit Profile
//             </button>
//           </div>
//         </div>

//         {/* Stats Row */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
//             <p className="text-gray-500 text-sm font-medium">Total Orders</p>
//             <p className="text-3xl font-extrabold text-gray-900 mt-2">{demoOrders.length}</p>
//           </div>
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
//             <p className="text-gray-500 text-sm font-medium">Total Spent</p>
//             <p className="text-3xl font-extrabold text-gray-900 mt-2">৳{totalSpent.toLocaleString()}</p>
//           </div>
//           <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
//             <p className="text-gray-500 text-sm font-medium">In Progress</p>
//             <p className="text-3xl font-extrabold text-gray-900 mt-2">
//               {demoOrders.filter((o) => o.status === "Processing").length}
//             </p>
//           </div>
//         </div>

//         {/* Orders Table */}
//         <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
//           <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
//             <h2 className="text-lg font-bold text-gray-900">My Orders</h2>
//             <span className="text-sm text-gray-400">{demoOrders.length} orders</span>
//           </div>

//           {demoOrders.length === 0 ? (
//             <div className="py-16 text-center text-gray-400">
//               You haven&apos;t placed any orders yet.
//             </div>
//           ) : (
//             <div className="overflow-x-auto">
//               <table className="w-full text-sm">
//                 <thead>
//                   <tr className="text-left text-gray-400 text-xs uppercase tracking-wide bg-gray-50">
//                     <th className="py-3 px-8 font-semibold">Order ID</th>
//                     <th className="py-3 px-4 font-semibold">Date</th>
//                     <th className="py-3 px-4 font-semibold">Items</th>
//                     <th className="py-3 px-4 font-semibold">Total</th>
//                     <th className="py-3 px-8 font-semibold">Status</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {demoOrders.map((order) => (
//                     <tr
//                       key={order.id}
//                       className="border-b border-gray-50 last:border-0 hover:bg-gray-50/60 transition"
//                     >
//                       <td className="py-5 px-8 font-semibold text-gray-800">{order.id}</td>
//                       <td className="py-5 px-4 text-gray-500">{order.date}</td>
//                       <td className="py-5 px-4 text-gray-600">{order.items}</td>
//                       <td className="py-5 px-4 text-gray-800 font-semibold">৳{order.total.toLocaleString()}</td>
//                       <td className="py-5 px-8">
//                         <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${statusStyle(order.status)}`}>
//                           <span className={`w-1.5 h-1.5 rounded-full ${statusDot(order.status)}`} />
//                           {order.status}
//                         </span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           )}
//         </div>

//       </div>

//       {/* Edit Profile Modal — এই page এর ভিতরেই খুলবে/বন্ধ হবে */}
//       {editOpen && (
//         <EditProfileModal
//           currentName={userInfo.name}
//           currentEmail={userInfo.email}
//           onClose={() => setEditOpen(false)}
//           onSave={(newName) => setUserInfo((prev) => ({ ...prev, name: newName }))}
//         />
//       )}
//     </div>
//   );
// }
"use client";
import { authClient } from "@/lib/auth-client"; 
import { useState, useEffect } from "react";
import EditProfileModal from "../EditProfileModal/EditProfileModal";

export default function OverviewPage() {
  const { data: session, isPending } = authClient.useSession();
  const [orders, setOrders] = useState([]);
  const [editOpen, setEditOpen] = useState(false);

  // অর্ডার লিস্ট ফেচ করা
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/orders");
        const contentType = res.headers.get("content-type");
        if (contentType && contentType.indexOf("application/json") !== -1) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error("Order fetch error:", error);
      }
    };
    fetchOrders();
  }, []);

  if (isPending) return <div className="p-20 text-center">Loading...</div>;
  if (!session) return <div className="p-20 text-center">Please login to view your profile.</div>;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        
        {/* Profile Header - ডাইনামিক ইউজার ডাটা */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 flex items-center gap-6">
          <div className="w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center text-2xl font-bold">
            {session.user.name?.charAt(0) || session.user.email.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold text-gray-900">{session.user.name}</h1>
            <p className="text-gray-500 text-sm">{session.user.email}</p>
          </div>
          <button 
            onClick={() => setEditOpen(true)} 
            className="px-5 py-2.5 rounded-xl border border-gray-200 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Edit Profile
          </button>
        </div>

        {/* Orders Table - ডাইনামিক অর্ডার ডাটা */}
        <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left text-gray-400">
                <th className="py-3 px-8">Order ID</th>
                <th className="py-3 px-4">Product</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-8">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.length > 0 ? (
                orders.map((order: any) => (
                  <tr key={order._id} className="border-b">
                    <td className="py-5 px-8 font-semibold">{order._id?.slice(-6)}</td>
                    <td className="py-5 px-4">{order.productTitle || "N/A"}</td>
                    <td className="py-5 px-4 font-bold">৳{order.price || 0}</td>
                    <td className="py-5 px-8">{order.status || "Pending"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-gray-400">No orders found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {editOpen && (
        <EditProfileModal
          currentName={session.user.name || ""}
          currentEmail={session.user.email}
          onClose={() => setEditOpen(false)}
          onSave={() => setEditOpen(false)}
        />
      )}
    </div>
  );
}