import React, { useEffect, useState } from 'react';
import { SparkleIcon } from './Icons';

interface Star {
  id: number;
  top: number;
  left: number;
  size: number;
  delay: number;
}

const MagicBackground: React.FC = () => {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    // Generate random stars for the magical effect
    // Reduced count for mobile performance
    const count = window.innerWidth < 768 ? 15 : 25;
    const newStars = Array.from({ length: count }).map((_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 12 + 6,
      delay: Math.random() * 5,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-br from-yellow-50 via-pink-50 to-yellow-100">
      {/* 
         The main background gradient above (from-yellow-50 via-pink-50 to-yellow-100) 
         ensures the "white pink yellow" theme is present everywhere.
      */}

      {/* Floating Color Blobs for extra depth */}
      <div className="absolute -top-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" />
      <div className="absolute top-1/2 -right-20 w-72 h-72 md:w-[30rem] md:h-[30rem] bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-float-delayed" />
      <div className="absolute -bottom-20 left-1/3 w-80 h-80 md:w-96 md:h-96 bg-yellow-100 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float" />
      
      {/* Extra warmth in the center */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white/40 via-transparent to-pink-100/30 opacity-60" />

      {/* Twinkling Stars */}
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute text-yellow-500"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animation: `twinkle 4s ease-in-out infinite ${star.delay}s`,
          }}
        >
          <SparkleIcon className="w-full h-full opacity-70" />
        </div>
      ))}
    </div>
  );
};

export default MagicBackground;