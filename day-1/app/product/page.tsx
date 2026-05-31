"use client";
import React, { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { tambahProdukAction, hapusProdukAction } from "./actions";

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
}

const PAGE_SIZE = 8;

export default function ProductPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  
  // 1. Ambil data awal customProducts dari localStorage saat pertama kali dimuat
  const [customProducts, setCustomProducts] = useState<Product[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("custom_products");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  // Ambil data ID produk yang dihapus dari localStorage
  const [deletedIds, setDeletedIds] = useState<number[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("deleted_ids");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });

  const [isPending, startTransition] = useTransition();

  // 2. Simpan customProducts ke localStorage setiap kali ada perubahan
  useEffect(() => {
    localStorage.setItem("custom_products", JSON.stringify(customProducts));
  }, [customProducts]);

  // Simpan deletedIds ke localStorage setiap kali ada perubahan
  useEffect(() => {
    localStorage.setItem("deleted_ids", JSON.stringify(deletedIds));
  }, [deletedIds]);

  useEffect(() => {
    setLoading(true);
    const fetchProducts = async () => {
      const skip = (page - 1) * PAGE_SIZE;
      
      const url = search
        ? `https://dummyjson.com/products/search?q=${encodeURIComponent(search)}&limit=${PAGE_SIZE}&skip=${skip}`
        : `https://dummyjson.com/products?limit=${PAGE_SIZE}&skip=${skip}`;
      
      try {
        const res = await fetch(url);
        const data = await res.json();
        
        // Filter produk dari API yang ID-nya sudah dihapus oleh user
        const filteredApiProducts = (data.products || []).filter(
          (p: Product) => !deletedIds.includes(p.id)
        );
        
        if (page === 1 && !search) {
          // Gabungkan produk custom buatan user dengan produk API yang belum dihapus
          setProducts([...customProducts, ...filteredApiProducts]);
        } else {
          setProducts(filteredApiProducts);
        }
        
        setTotal((data.total || 0) + customProducts.length - deletedIds.filter(id => id <= 100).length);
      } catch (error) {
        console.error("Gagal mengambil data produk:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [search, page, customProducts, deletedIds]); 

  const handleTambahProduk = async (formData: FormData) => {
    startTransition(async () => {
      const hasil = await tambahProdukAction(formData);
      if (hasil.error) {
        alert(hasil.error);
      } else if (hasil.success && hasil.data) {
        // Beri ID unik tiruan agar tidak bertabrakan (misal pake timestamp)
        const produkBaru = { ...hasil.data, id: Date.now() };
        setCustomProducts((prev) => [produkBaru, ...prev]);
      }
    });
  };

  const handleHapusProduk = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    if (!confirm("Apakah Anda yakin ingin menghapus produk ini?")) return;

    startTransition(async () => {
      const hasil = await hapusProdukAction(id);
      if (hasil.error) {
        alert(hasil.error);
      } else if (hasil.success) {
        // Jika produk yang dihapus adalah produk custom
        if (customProducts.some(p => p.id === id)) {
          setCustomProducts(prev => prev.filter(p => p.id !== id));
        } else {
          // Jika produk bawaan API dummyjson, catat ID-nya ke list terhapus
          setDeletedIds(prev => [...prev, id]);
        }
        alert("Produk berhasil dihapus!");
      }
    });
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-blue-100 to-purple-100 py-8 px-2">
      <div className="max-w-4xl mx-auto bg-white/80 rounded-2xl shadow-2xl p-6 border border-blue-200">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center mb-6 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent drop-shadow-lg">
          🛒 Product List
        </h1>
        
        {/* ==================== FORM TAMBAH PRODUK (POST) ==================== */}
        <div className="mb-8 p-4 bg-white/90 border-2 border-purple-200 rounded-xl shadow-md">
          <h3 className="text-lg font-bold text-purple-700 mb-3">➕ Tambah Produk Baru</h3>
          <form action={handleTambahProduk} className="flex flex-col gap-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                name="title"
                placeholder="Nama Produk"
                required
                className="border-2 border-gray-300 p-2 rounded-lg outline-none focus:border-purple-500"
              />
              <input
                type="number"
                name="price"
                placeholder="Harga ($)"
                required
                className="border-2 border-gray-300 p-2 rounded-lg outline-none focus:border-purple-500"
              />
            </div>
            <input
              type="text"
              name="description"
              placeholder="Deskripsi Singkat Produk"
              className="border-2 border-gray-300 p-2 rounded-lg outline-none focus:border-purple-500"
            />
            <button
              type="submit"
              disabled={isPending}
              className="bg-gradient-to-r from-purple-500 to-blue-500 text-white font-bold py-2 rounded-lg hover:opacity-90 disabled:opacity-50 transition-all shadow"
            >
              {isPending ? "Memproses ke API Server..." : "Simpan Produk"}
            </button>
          </form>
        </div>
        {/* =================================================================== */}

        <div className="mb-6 flex flex-col md:flex-row gap-2 justify-center items-center">
          <input
            type="text"
            placeholder="Cari produk..."
            value={search}
            onChange={e => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border-2 border-blue-400 focus:border-purple-500 outline-none px-4 py-2 rounded-full shadow transition-all w-full md:w-80 bg-white/90 text-gray-900 font-medium placeholder:text-gray-400"
          />
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-40">
            <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-b-4 border-purple-400"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {products.length === 0 ? (
              <div className="col-span-2 text-center text-lg text-gray-500 py-8">
                Produk tidak ditemukan.
              </div>
            ) : (
              products.map(product => (
                <Link href={`/product/${product.id}`} key={product.id} className="block">
                  <div className="group border-2 border-blue-100 hover:border-purple-400 rounded-xl p-4 flex gap-4 items-center bg-gradient-to-br from-white via-blue-50 to-purple-50 shadow-lg transition-all duration-200 hover:scale-105 hover:shadow-2xl cursor-pointer relative">
                    
                    <img
                      src={product.thumbnail || "https://picsum.photos"}
                      alt={product.title}
                      className="w-24 h-24 object-cover rounded-xl border-2 border-blue-200 group-hover:border-purple-400 shadow-md transition-all"
                    />
                    <div className="flex-1 pr-8"> {/* Ditambahkan padding kanan agar teks tidak menabrak tombol hapus */}
                      <h2 className="font-bold text-xl text-blue-700 group-hover:text-purple-700 transition-all">
                        {product.title}
                      </h2>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                        {product.description}
                      </p>
                      <div className="mt-2 font-extrabold text-lg text-purple-600">
                        ${product.price}
                      </div>
                    </div>

                    {/* ==================== TOMBOL DELETE (HAPUS) ==================== */}
                    <button
                      onClick={(e) => handleHapusProduk(e, product.id)}
                      disabled={isPending}
                      title="Hapus Produk"
                      className="absolute top-4 right-4 bg-red-100 text-red-600 hover:bg-red-600 hover:text-white p-2 rounded-full transition-all duration-200 shadow z-10 disabled:opacity-40"
                    >
                      🗑️
                    </button>
                    {/* =============================================================== */}

                  </div>
                </Link>
              ))
            )}
          </div>
        )}

        {/* Pagination */}
        {!loading && products.length > 0 && (
          <div className="flex justify-center items-center gap-2 mt-8">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 rounded-full font-bold border-2 border-blue-400 bg-gradient-to-r from-blue-400 to-purple-400 text-white shadow hover:from-blue-500 hover:to-purple-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              ⬅️ Prev
            </button>
            <span className="font-semibold text-blue-700 mx-2">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 rounded-full font-bold border-2 border-purple-400 bg-gradient-to-r from-purple-400 to-blue-400 text-white shadow hover:from-purple-500 hover:to-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Next ➡️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
