export default function Footer() {
  return (
    <footer className="bg-white text-white py-12 mt-16">
      <div className="container mx-auto px-6 text-center">
        <p className="text-lg font-bold">E-Shop</p>
        <p className="text-gray-400 mt-2">© 2026 E-Shop. All rights reserved.</p>
        <div className="flex justify-center gap-6 mt-6">
          <a href="#" className="hover:text-blue-400">Facebook</a>
          <a href="#" className="hover:text-blue-400">Instagram</a>
          <a href="#" className="hover:text-blue-400">Twitter</a>
        </div>
      </div>
    </footer>
  );
}