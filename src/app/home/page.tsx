'use client';
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Game1 from "../../components/Game1";
import Game2 from "../../components/Game2";

export default function Home() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [selectedGame, setSelectedGame] = useState<'game1' | 'game2' | null>(null);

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
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4 text-white">Selamat Datang!</h1>

      {!selectedGame && (
        <div className="bg-gray-900 rounded-2xl p-10 flex flex-col items-center gap-6 shadow-2xl w-full max-w-sm">
          <h2 className="text-white text-2xl font-bold">Choose Your Game</h2>

          <div className="flex gap-4">
            <button
              onClick={() => setSelectedGame('game1')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all hover:scale-105"
            >
              🐹 Whack Mole
            </button>
            <button
              onClick={() => setSelectedGame('game2')}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-all hover:scale-105"
            >
              🐍 Snake Game
            </button>
          </div>

          <p className="text-gray-400 text-sm italic">Pick one to start playing!</p>
        </div>
      )}

      {/* Kalau sudah pilih → tampilkan game + tombol back */}
      {selectedGame === 'game1' && (
        <div className="flex flex-col items-center">
          <Game1 />
          <button
            onClick={() => setSelectedGame(null)}
            className="mt-6 bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2.5 rounded-xl transition-all"
          >
            ← Back to Game Selection
          </button>
        </div>
      )}

      {selectedGame === 'game2' && (
        <div className="flex flex-col items-center">
          <Game2 />
          <button
            onClick={() => setSelectedGame(null)}
            className="mt-6 bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-2.5 rounded-xl transition-all"
          >
            ← Back to Game Selection
          </button>
        </div>
      )}

    </div>
  );
}
