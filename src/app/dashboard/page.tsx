// src/app/dashboard/page.tsx
"use client";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">My Dashboard</h1>

        <div className="grid md:grid-cols-4 gap-6">
          {/* সাইডবার মেনু */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
            <ul className="space-y-4">
              <li className="font-bold text-blue-600 cursor-pointer">Overview</li>
              <li className="text-gray-600 hover:text-blue-600 cursor-pointer">My Orders</li>
              <li className="text-gray-600 hover:text-blue-600 cursor-pointer">Profile</li>
              <li className="text-gray-600 hover:text-blue-600 cursor-pointer">Settings</li>
            </ul>
          </div>

          {/* মেইন কন্টেন্ট এরিয়া */}
          <div className="md:col-span-3 space-y-6">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4">Welcome back, John!</h2>
              <p className="text-gray-600">Here you can manage your orders and account details.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4">Recent Orders</h2>
              <p className="text-gray-500 italic">No orders found yet.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}