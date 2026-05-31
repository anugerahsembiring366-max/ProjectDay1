import Link from "next/link";
import Pagination from "../components/Pagination";

const pages = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/instagram", label: "Instagram" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-slate-900 text-white">
      {/* Sidebar Sederhana */}
      <aside className="w-64 bg-slate-950 p-6 flex flex-col gap-4 border-r border-slate-800">
        <h2 className="text-xl font-bold text-blue-400">Admin Panel</h2>
        <nav className="flex flex-col gap-2">
          <Link href="/dashboard" className="p-2 bg-blue-600 rounded-md">Ringkasan</Link>
          <Link href="/" className="p-2 hover:bg-slate-800 rounded-md transition-colors">Keluar ke Beranda</Link>
        </nav>
      </aside>

      {/* Konten Utama Dashboard */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6">Dashboard Ringkasan</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
            <h3 className="text-gray-400 text-sm">Total Pengunjung</h3>
            <p className="text-2xl font-bold mt-2">1,250 Orang</p>
          </div>
          <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
            <h3 className="text-gray-400 text-sm">Pesan Masuk</h3>
            <p className="text-2xl font-bold mt-2">14 Pesan</p>
          </div>
          <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
            <h3 className="text-gray-400 text-sm">Status Sistem</h3>
            <p className="text-2xl font-bold text-emerald-400 mt-2">Aktif</p>
          </div>
        </div>

        <Pagination pages={pages} currentIndex={3} />
      </main>
    </div>
  );
}