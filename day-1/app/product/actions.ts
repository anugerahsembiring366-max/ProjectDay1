'use server'

import { revalidatePath } from 'next/cache';

// ==========================================
// 1. PROSES POST (TAMBAH PRODUK KE API)
// ==========================================
export async function tambahProdukAction(formData: FormData) {
  const title = formData.get("title") as string;
  const price = formData.get("price") as string;
  const description = formData.get("description") as string;

  // Validasi input form
  if (!title || !price) {
    return { error: "Nama dan Harga wajib diisi!" };
  }

  try {
    // Mengirim data baru ke rute POST resmi DummyJSON
    const res = await fetch('https://dummyjson.com/products/add', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify({
        title: title,
        price: Number(price),
        description: description || "No description provided.",
        thumbnail: "https://picsum.photos" // Gambar tiruan otomatis
      })
    });

    if (!res.ok) {
      return { error: `Server DummyJSON menolak request POST: ${res.status}` };
    }

    const data = await res.json();
    
    // Refresh cache halaman agar tersinkronisasi
    revalidatePath('/product');
    return { success: true, data };
  } catch (error) {
    console.error("Error pada server action POST:", error);
    return { error: "Terjadi gangguan jaringan saat menambah produk." };
  }
}

// ==========================================
// 2. PROSES DELETE (HAPUS PRODUK DARI API)
// ==========================================
export async function hapusProdukAction(idProduk: number | string) {
  const idAngka = Number(idProduk);

  // Jika produk baru buatan sendiri (ID tidak ada di database asli DummyJSON)
  // DummyJSON hanya memiliki ID produk bawaan dari nomor 1 sampai 194.
  if (idAngka > 194 || isNaN(idAngka)) {
    // Langsung izinkan sukses agar komponen klien bisa menghapus dari state UI lokal
    return { success: true, id: idProduk };
  }

  try {
    // Mengirim perintah hapus ke rute DELETE resmi DummyJSON
    const res = await fetch(`https://dummyjson.com/products/${idAngka}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      return { error: `Gagal menghapus data di API (Status: ${res.status})` };
    }

    const data = await res.json();
    
    // Memastikan respons dari API DummyJSON mengembalikan status "isDeleted: true"
    if (data.isDeleted) {
      revalidatePath('/product');
      return { success: true, id: idAngka };
    }

    return { error: "API tidak mengonfirmasi penghapusan data." };
  } catch (error) {
    console.error("Error pada server action DELETE:", error);
    return { error: "Gagal terhubung ke API untuk menghapus produk." };
  }
}
