import Link from "next/link";
import Pagination from "../components/Pagination";

const pages = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/instagram", label: "Instagram" },
];

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-900 text-white gap-6">
      <h1 className="text-4xl font-bold">Halaman Kontak</h1>
      <p className="text-gray-400">Hubungi kami melalui email: support@example.com</p>
      
      <Link 
        href="/" 
        className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
      >
        ⬅ Kembali ke Beranda
      </Link>

      <Pagination pages={pages} currentIndex={2} />
    </div>
  );
}