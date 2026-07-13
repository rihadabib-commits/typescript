// src/app/admin/layout.tsx
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* ফিক্সড সাইডবার */}
      <aside className="w-64  text-white p-6 shadow-xl flex flex-col">
        <h1 className="text-xl font-bold mb-10 text-blue-400"> Admin</h1>
        <nav className="space-y-2 flex-1">
          <a href="/admin" className="block p-3  rounded-lg transition">Dashboard</a>
        
          <a href="/admin/orders" className="block p-3 rounded-lg transition">Manage Orders</a>
        
          <a href="/admin/users" className="block p-3  rounded-lg transition">Users</a>
        </nav>
        
        {/* ফুটার লিংক (যদি প্রয়োজন হয়) */}
        <div className="border-t border-gray-800 pt-4">
          <a href="/" className="block p-3 text-gray-400 hover:text-white transition">← Back to Store</a>
        </div>
      </aside>

      {/* মেইন এরিয়া */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* টপবার */}
        <header className="h-16 bg-white shadow-sm flex items-center justify-between px-8 border-b">
          <h2 className="font-semibold text-gray-700">Admin Panel</h2>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-500">Welcome, Admin</span>
            <div className="w-8 h-8 bg-blue-600 rounded-full"></div>
          </div>
        </header>
        
        {/* ডাইনামিক কন্টেন্ট */}
        <main className="flex-1 p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}