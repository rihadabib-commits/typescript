"use client";
import { useState, useEffect } from "react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalSales: 0,
    pendingOrders: 0,
    users: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/admin/stats");
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Dashboard Overview</h1>
      
      {/* শুধু ৩টি কার্ড রাখা হলো */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500">Total Sales</p>
          <h3 className="text-2xl font-bold mt-2">৳{stats.totalSales.toLocaleString()}</h3>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500">Pending Orders</p>
          <h3 className="text-2xl font-bold mt-2">{stats.pendingOrders}</h3>
        </div>
        
        <div className="bg-white p-6 rounded-2xl shadow-sm border">
          <p className="text-gray-500">Users</p>
          <h3 className="text-2xl font-bold mt-2">{stats.users}</h3>
        </div>
      </div>
    </div>
  );
}