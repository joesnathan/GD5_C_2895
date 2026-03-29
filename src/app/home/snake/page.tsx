'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Game2 from '../../../components/Game2';
import Link from 'next/link';

export default function SnakePage() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);

  // Auth guard — sama seperti home
  useEffect(() => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn) {
      router.push('/auth/notauthorized');
    } else {
      setIsAuthorized(true);
    }
  }, []);

  if (!isAuthorized) return null;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4">
      <h1 className="text-4xl font-bold mb-2 text-white">🐍 Snake Game</h1>
      <Game2 />
      <Link
        href="/home"
        className="mt-8 bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2.5 rounded-xl transition-all"
      >
        ← Kembali ke Home
      </Link>
    </div>
  );
}