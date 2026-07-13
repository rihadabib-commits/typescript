"use client";
import { useState, useEffect } from "react";

export default function ManageUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // ব্যাকএন্ড থেকে ইউজার ডাটা ফেচ করা
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/users");
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // ইউজার রিমুভ করার ফাংশন
  const handleRemove = async (userId: string) => {
    if (!confirm("Are you sure you want to remove this user?")) return;
    
    try {
      await fetch(`http://localhost:5000/api/users/${userId}`, { method: 'DELETE' });
      setUsers(users.filter(u => u._id !== userId));
    } catch (error) {
      console.error("Error removing user:", error);
    }
  };

  if (loading) return <div className="p-6">Loading users...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Manage Users</h2>

      <div className="bg-white p-6 rounded-2xl shadow-sm border">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-400 border-b">
              <th className="pb-4 font-medium">Name</th>
              <th className="pb-4 font-medium">Email</th>
              <th className="pb-4 font-medium">Role</th>
              <th className="pb-4 font-medium">Joined</th>
              <th className="pb-4 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {users.map((user) => (
              <tr key={user._id}>
                <td className="py-4 font-semibold">{user.name || "N/A"}</td>
                <td className="py-4 text-gray-600">{user.email}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    user.role === "admin" ? "bg-purple-100 text-purple-700" : "bg-gray-100 text-gray-700"
                  }`}>
                    {user.role || "User"}
                  </span>
                </td>
                <td className="py-4 text-gray-500">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "N/A"}
                </td>
                <td className="py-4 text-right">
                  <button 
                    onClick={() => handleRemove(user._id)}
                    className="text-red-600 hover:underline text-sm font-semibold"
                  >
                    Remove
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