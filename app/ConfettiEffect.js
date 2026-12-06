'use client';

import { useEffect, useState } from 'react';
import Confetti from 'react-confetti';

export default function ConfettiEffect() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [isActive, setIsActive] = useState(false);
  const [recycle, setRecycle] = useState(true);

  useEffect(() => {
    const initFrameId = requestAnimationFrame(() => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
      setIsActive(true);
    });

    let resizeFrameId;
    const handleResize = () => {
      if (resizeFrameId) {
        cancelAnimationFrame(resizeFrameId);
      }
      resizeFrameId = requestAnimationFrame(() => {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const timer = setTimeout(() => {
      setRecycle(false);
    }, 5000);

    return () => {
      cancelAnimationFrame(initFrameId);
      if (resizeFrameId) {
        cancelAnimationFrame(resizeFrameId);
      }
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  if (!isActive) {
    return null;
  }

  return (
    <Confetti
      width={dimensions.width}
      height={dimensions.height}
      recycle={recycle}
      numberOfPieces={250}
      gravity={0.2}
      onConfettiComplete={(confetti) => {
        setIsActive(false);
        confetti?.reset();
      }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 9999,
        pointerEvents: 'none',
      }}
    />
  );
}
