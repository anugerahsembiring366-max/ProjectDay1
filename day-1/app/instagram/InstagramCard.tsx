
'use client';

import { useState, useEffect, FormEvent } from 'react';
import { usePathname } from 'next/navigation';

interface UserAction { username: string; time: string; }
interface Comment { id: number; user: string; text: string; likes: string[]; }

export default function InstagramCard() {
  const pathname = usePathname();
  const [currentUser, setCurrentUser] = useState<string>("anugerah s");
  const [userInput, setUserInput] = useState<string>("");
  const [showComments, setShowComments] = useState<boolean>(false);
  const [showSummaryData, setShowSummaryData] = useState<boolean>(false);
  const [newComment, setNewComment] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const [likedUsers, setLikedUsers] = useState<UserAction[]>([]);
  const [unlikedUsers, setUnlikedUsers] = useState<UserAction[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);

  useEffect(() => {
    const savedLikes = localStorage.getItem('ig_liked_users');
    const savedUnlikes = localStorage.getItem('ig_unliked_users');
    const savedComments = localStorage.getItem('ig_comments_v3');
    if (savedLikes) setLikedUsers(JSON.parse(savedLikes));
    if (savedUnlikes) setUnlikedUsers(JSON.parse(savedUnlikes));
    if (savedComments) setComments(JSON.parse(savedComments));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('ig_liked_users', JSON.stringify(likedUsers));
      localStorage.setItem('ig_unliked_users', JSON.stringify(unlikedUsers));
      localStorage.setItem('ig_comments_v3', JSON.stringify(comments));
    }
  }, [likedUsers, unlikedUsers, comments, isLoaded]);
  const handleLike = () => {
    const isAlreadyLiked = likedUsers.some(user => user.username === currentUser);
    if (isAlreadyLiked) {
      setLikedUsers(prev => prev.filter(user => user.username !== currentUser));
    } else {
      const timeString = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setUnlikedUsers(prev => prev.filter(user => user.username !== currentUser));
      setLikedUsers(prev => [...prev, { username: currentUser, time: timeString }]);
    }
  };
 
  const handleUnlike = () => {
    const isAlreadyUnliked = unlikedUsers.some(user => user.username === currentUser);
    if (isAlreadyUnliked) {
      setUnlikedUsers(prev => prev.filter(user => user.username !== currentUser));
    } else {
      const timeString = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
      setLikedUsers(prev => prev.filter(user => user.username !== currentUser));
      setUnlikedUsers(prev => [...prev, { username: currentUser, time: timeString }]);
    }
  };

  const handleLikeComment = (commentId: number) => {
    setComments(prev => prev.map(c => {
      if (c.id === commentId) {
        const hasLiked = c.likes?.includes(currentUser) || false;
        return { ...c, likes: hasLiked ? (c.likes || []).filter(n => n !== currentUser) : [...(c.likes || []), currentUser] };
      }
      return c;
    }));
  };

  const handleSwitchUser = (e: FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;
    setCurrentUser(userInput.trim().toLowerCase().replace(/\s+/g, '_'));
    setUserInput('');
  };

  const handleAddComment = (e: FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setComments([...comments, { id: Date.now(), user: currentUser, text: newComment, likes: [] }]);
    setNewComment('');
  };

  const handleDeleteComment = (commentId: number) => {
    setComments(comments.filter(c => c.id !== commentId));
  };

  const handleResetData = () => {
    localStorage.clear();
    setLikedUsers([]); setUnlikedUsers([]); setComments([]);
    alert('Memori direset!');
  };

  const isCurrentLiked = likedUsers.some(u => u.username === currentUser);
  const isCurrentUnliked = unlikedUsers.some(u => u.username === currentUser);
  return (
    <div style={{ maxWidth: '450px', margin: '20px auto', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ backgroundColor: '#fff', border: '1px solid #dbdbdb', borderRadius: '8px', padding: '15px', marginBottom: '15px' }}>
        <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#777', backgroundColor: '#eee', padding: '5px', borderRadius: '4px' }}>
          📍 URL aktif: <b>{pathname}</b>
        </p>
        <p style={{ margin: '0 0 10px 0', fontSize: '13px', color: '#555' }}>
          👤 Akun aktif: <strong style={{ color: '#0095f6' }}>{currentUser}</strong>
        </p>
        <form onSubmit={handleSwitchUser} style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
          <input type="text" placeholder="User baru..." value={userInput} onChange={(e) => setUserInput(e.target.value)} style={{ flex: 1, padding: '8px', borderRadius: '6px', border: '1px solid #dbdbdb', fontSize: '13px' }} />
          <button type="submit" style={{ padding: '8px 12px', backgroundColor: '#262626', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '13px' }}>Ganti</button>
        </form>
        <button onClick={handleResetData} style={{ width: '100%', padding: '6px', backgroundColor: '#fff0f0', border: '1px solid #ffcccc', borderRadius: '6px', color: '#cc0000', fontSize: '11px', cursor: 'pointer' }}>🗑️ Reset Memori</button>
      </div>

      <div style={{ border: '1px solid #dbdbdb', borderRadius: '8px', backgroundColor: '#fff' }}>
        <div style={{ display: 'flex', alignItems: 'center', padding: '12px' }}>
          <img src="/Pesona Indonesia.jpg" alt="Avatar" style={{ borderRadius: '50%', marginRight: '10px', width: '32px', height: '32px' }} />
          <span style={{ fontWeight: 'bold', fontSize: '14px' }}>Pesona Indonesia</span>
        </div>

        <img src="/Danau Toba.jpg" alt="Post" onDoubleClick={handleLike} style={{ width: '100%', display: 'block', cursor: 'pointer', userSelect: 'none' }} />

        <div style={{ padding: '12px' }}>
          <div style={{ marginBottom: '15px', fontSize: '14px', lineHeight: '1.5' }}>
            <span style={{ fontWeight: 'bold', marginRight: '8px' }}>Pesona Indonesia</span>
            Indahnya pemandangan Danau Toba yang mempesona, keajaiban alam Indonesia. 🌲⛰️ Sumatra Utara!
          </div>

          <div style={{ display: 'flex', gap: '15px', marginBottom: '10px' }}>
            <button onClick={handleLike} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: isCurrentLiked ? '#ff4d4d' : '#262626' }}>
              {isCurrentLiked ? '❤️ Liked' : '🤍 Like'}
            </button>
            <button onClick={handleUnlike} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', opacity: isCurrentUnliked ? 1 : 0.5 }}>
              {isCurrentUnliked ? '💔 Unliked' : '💔 Unlike'}
            </button>
            <button onClick={() => setShowComments(!showComments)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>
              💬 Komentar ({comments.length})
            </button>
          </div>

          <div style={{ marginBottom: '15px', fontSize: '13px', display: 'flex', gap: '15px', color: '#444' }}>
            <span><b>❤️ {likedUsers.length}</b> suka</span>
          
          </div>

          {showComments && (
            <div style={{ borderTop: '1px solid #eee', paddingTop: '10px', marginBottom: '15px' }}>
              {comments.map(c => {
                const isCommentLikedByMe = c.likes?.includes(currentUser);
                return (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
                      <span style={{ fontWeight: 'bold' }}>{c.user}</span>
                      <span style={{ color: '#333' }}>{c.text}</span>
                    </div>
                    
                    {/* 🌟 PERBAIKAN TATA LETAK: Tombol berbentuk jantung pindah ke samping kanan teks komentar */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginLeft: '10px' }}>
                      <button 
                        onClick={() => handleLikeComment(c.id)} 
                        style={{ background: 'none', border: 'none', fontSize: '14px', cursor: 'pointer', padding: 0 }}
                        title={`${c.likes?.length || 0} orang menyukai`}
                      >
                        {isCommentLikedByMe ? '❤️' : '🤍'}
                        <span style={{ fontSize: '11px', color: '#888', marginLeft: '3px' }}>{c.likes?.length || 0}</span>
                      </button>

                      {c.user === currentUser && (
                        <button onClick={() => handleDeleteComment(c.id)} style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '11px' }}>Hapus</button>
                      )}
                    </div>
                  </div>
                );
              })}
              <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
                <input type="text" placeholder="Komentar..." value={newComment} onChange={(e) => setNewComment(e.target.value)} style={{ flex: 1, padding: '5px', borderRadius: '4px', border: '1px solid #dbdbdb', fontSize: '12px' }} />
                <button type="submit" style={{ padding: '5px 10px', backgroundColor: '#0095f6', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', fontWeight: 'bold' }}>Kirim</button>
              </form>
            </div>
          )}

          <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '10px', marginTop: '15px' }}>
            <button onClick={() => setShowSummaryData(!showSummaryData)} style={{ width: '100%', padding: '8px', backgroundColor: '#fcfcfc', border: '1px solid #e0e0e0', borderRadius: '6px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', color: '#555' }}>
              {showSummaryData ? '🔼 Hide Data' : '🔽 Show Data'}
            </button>
          </div>

          {showSummaryData && (
            <div style={{ marginTop: '10px', backgroundColor: '#fafafa', padding: '12px', borderRadius: '6px', border: '1px solid #eaeaea', fontSize: '12px' }}>
              <div style={{ marginBottom: '12px' }}>
                <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', color: '#ff4d4d' }}>👥 Pengguna Like:</p>
                {likedUsers.length === 0 ? <p style={{ color: '#999', fontStyle: 'italic', margin: 0 }}>Belum ada.</p> : likedUsers.map((u, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0' }}>
                    <span style={{ fontWeight: 'bold' }}>{u.username}</span><span style={{ color: '#aaa', fontSize: '11px' }}>🕒 {u.time}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginBottom: '12px', borderTop: '1px dashed #ddd', paddingTop: '8px' }}>
                <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', color: '#555' }}>👥 Pengguna Unlike:</p>
                {unlikedUsers.length === 0 ? <p style={{ color: '#999', fontStyle: 'italic', margin: 0 }}>Belum ada.</p> : unlikedUsers.map((u, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 0' }}>
                    <span style={{ fontWeight: 'bold' }}>{u.username}</span><span style={{ color: '#aaa', fontSize: '11px' }}>🕒 {u.time}</span>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px dashed #ddd', paddingTop: '8px' }}>
                <p style={{ margin: '0 0 5px 0', fontWeight: 'bold', color: '#0095f6' }}>👥 Riwayat Komentar:</p>
                {comments.length === 0 ? <p style={{ color: '#999', fontStyle: 'italic', margin: 0 }}>Belum ada.</p> : comments.map(c => (
                  <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontWeight: 'bold' }}>{c.user}</span><span>{c.text}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span style={{ fontSize: '11px', color: '#888' }}>❤️ {c.likes?.length || 0}</span>
                      {c.user === currentUser && <button onClick={() => handleDeleteComment(c.id)} style={{ background: 'none', border: 'none', color: 'red', cursor: 'pointer', fontSize: '11px' }}>Hapus</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
