interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
}

export default async function BerandaUtama() {
  const apiUrl = "https://api.vercel.app/blog";
  const apiKey = process.env.NEXT_SERVER_API_KEY || "API_KEY_RAHASIA_TERSEMBUNYI";

  let posts: Post[] = [];
  let errorMsg = "";

  try {
    // Menambahkan cache: 'no-store' wajib digunakan agar Next.js 
    // terpaksa mengambil data segar baru dan membuang HTML error yang tersangkut kemarin
    const response = await fetch(apiUrl, {
      method: 'GET',
      cache: 'no-store' 
    });

    if (!response.ok) {
      throw new Error(`Server API Vercel menolak akses (Status: ${response.status})`);
    }

    const data = await response.json();
    posts = data.slice(0, 10); 
  } catch (error) {
    errorMsg = error instanceof Error ? error.message : "Gagal terhubung ke API Vercel";
  }

  return (
  <main style={{ backgroundColor: '#fafafa', minHeight: '100vh', padding: '40px 20px', fontFamily: 'Arial, sans-serif' }}>
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      
      <div style={{ backgroundColor: '#fff', border: '1px solid #dbdbdb', borderRadius: '8px', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
        
        {/* JIKA TERJADI ERROR AKAN LANGSUNG DITAMPILKAN DI SINI */}
        {errorMsg ? (
          <div style={{ padding: '15px', backgroundColor: '#f8d7da', color: '#721c24', borderRadius: '6px', fontSize: '13px' }}>
            ❌ <b>Gagal Memuat API:</b> {errorMsg}
          </div>
        ) : (
          /* LOOPING UTAMA DATA ASLI API VERCEL */
          <div style={{ 
  display: 'grid', 
  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', // Otomatis bagi kolom ke samping
  gap: '15px', 
  width: '100%' 
}}>
  {posts.map((post) => (
    <div 
      key={post.id} 
      style={{ 
        backgroundColor: '#f9f9f9', 
        padding: '12px', 
        borderRadius: '6px', 
        border: '1px solid #eee',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between' // Jaga tombol/info penulis tetap di bawah kotak
      }}
    >
      <div>
        <h4 style={{ margin: '0 0 5px 0', color: '#0095f6', fontSize: '14px' }}>
          📢 {post.title}
        </h4>
        <p style={{ margin: '0 0 12px 0', fontSize: '12px', color: '#555', lineHeight: '1.4' }}>
          {post.content}
        </p>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#aaa', borderTop: '1px solid #f0f0f0', paddingTop: '6px', marginTop: 'auto' }}>
        <span>By: <b>{post.author}</b></span>
        <span>{post.date}</span>
      </div>
    </div>
  ))}
</div>
        )}

      </div>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <a href="/instagram" style={{ display: 'inline-block', padding: '10px 20px', backgroundColor: '#262626', color: '#fff', textDecoration: 'none', borderRadius: '6px', fontSize: '13px', fontWeight: 'bold' }}>
          📸 Buka Halaman Instagram →
        </a>
      </div>

    </div>
  </main>
);
}