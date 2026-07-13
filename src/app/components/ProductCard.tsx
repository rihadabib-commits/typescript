import Link from "next/link";

interface Props {
  id: any;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export default function ProductCard({ id, title, price, image, category, description }: Props) {
  return (
    <div className="bg-white border rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all">
      <img src={image} alt={title} className="w-full h-48 object-cover rounded-xl" />
      <h3 className="text-lg font-bold mt-2">{title}</h3>
      <p className="text-blue-700 font-extrabold text-xl">${price}</p>
      
      {/* ডাইনামিকলি ডাটা পাঠানো */}
      <Link href={{
        pathname: '/checkout',
        query: { id, title, price }
      }}>
        <button className="mt-4 bg-green-600 text-white px-4 py-2 rounded-lg w-full font-bold">
          Buy Now
        </button>
      </Link>
    </div>
  );
}