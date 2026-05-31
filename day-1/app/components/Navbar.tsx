import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full bg-slate-950 border-b border-slate-800 px-8 py-4 flex justify-between items-center text-white">
      <div className="text-xl font-bold text-blue-400">Project Saya</div>
      <div className="flex gap-6">
        <Link href="/" className="hover:text-blue-400 transition-colors">Beranda</Link>
        <Link href="/about" className="hover:text-blue-400 transition-colors">About</Link>
        <Link href="/contact" className="hover:text-blue-400 transition-colors">Contact</Link>
        <Link href="/dashboard" className="hover:text-blue-400 transition-colors text-purple-400">Dashboard</Link>
        <Link href="/instagram" className="hover:text-blue-400 transition-colors text-pink-400">Instagram</Link>
        <Link href="/product" className="hover:text-blue-400 transition-colors">Product</Link>
      </div>
    </nav>
  );
}