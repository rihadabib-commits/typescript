"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client"; // তোমার authClient ইমপোর্ট করো

export default function EditProfileModal({
  currentName,
  currentEmail,
  onClose,
  onSave,
}: {
  currentName: string;
  currentEmail: string;
  onClose: () => void;
  onSave: (name: string) => void;
}) {
  const [name, setName] = useState(currentName);
  const [loading, setLoading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Better Auth ব্যবহার করে প্রোফাইল আপডেট করা
      await authClient.updateUser({
        name: name,
      });

      // সফল হলে কন্টেইনার পেজে ডাটা পাঠিয়ে দেওয়া
      onSave(name);
      onClose();
      // পেজ রিলোড দিলে নতুন নাম সাথে সাথে দেখাবে
      window.location.reload(); 
    } catch (error) {
      console.error("প্রোফাইল আপডেট করতে সমস্যা হয়েছে:", error);
      alert("আপডেট ব্যর্থ হয়েছে!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-8 relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-gray-400 hover:text-gray-700 text-xl"
        >
          ✕
        </button>

        <h2 className="text-xl font-extrabold text-gray-900 mb-1">Edit Profile</h2>
        <p className="text-gray-500 text-sm mb-6">Update your account information.</p>

        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full p-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={currentEmail}
              disabled
              className="w-full p-3.5 rounded-xl border border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}