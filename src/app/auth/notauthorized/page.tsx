'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function NotAuthorized() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/auth/login');
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white rounded-xl shadow-lg overflow-hidden text-center max-w-sm w-full">
        
        {/* Gambar iceng */}
        <img
          src="/landscape.jpg" 
          alt="not authorized"
          className="w-full h-48 object-cover"
        />

        {/* isi bawah gambar */}
        <div className="p-8">
          <div className="text-5xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Anda belum login</h2>
          <p className="text-gray-500 mb-2">Silakan login terlebih dahulu.</p>
          <p className="text-gray-400 text-sm mb-6">Dialihkan ke login dalam 3 detik...</p>
          <button
            onClick={() => router.push('/auth/login')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-6 rounded-lg"
          >
            ← Kembali ke Login
          </button>
        </div>

      </div>
    </div>
  );
}