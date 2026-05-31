import InstagramCard from "./InstagramCard";
import Pagination from "../components/Pagination";

const pages = [
  { href: "/", label: "Beranda" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/instagram", label: "Instagram" },
];

export default function InstagramPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white px-4 py-8">
      <div className="mx-auto max-w-4xl rounded-3xl bg-slate-900/95 border border-slate-800 p-6 shadow-xl">
        <h1 className="text-4xl font-bold text-pink-400 mb-4">Instagram</h1>
        <p className="text-gray-400 mb-6">
        
        </p>

        <div className="rounded-3xl bg-white/95 p-4 text-slate-900 shadow-lg">
          <InstagramCard />
        </div>

        <Pagination pages={pages} currentIndex={4} />
      </div>
    </div>
  );
}
