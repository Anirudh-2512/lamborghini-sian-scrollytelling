"use client";

import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, MotionValue } from "framer-motion";

interface SianScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
}

export default function SianScrollCanvas({ scrollYProgress }: SianScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const totalFrames = 240;
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `/images/sian-sequence/${i}.jpg`;
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Set up high-DPI canvas
  const setupCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Scale for retina (capped on mobile for performance)
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    return ctx;
  };

  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !images[frameIndex]) return;

    const img = images[frameIndex];
    if (!img.complete) return;

    // We do not scale for retina in drawImage if we recalculate dimensions
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate object-cover dimensions
    const canvasRatio = window.innerWidth / window.innerHeight;
    const imgRatio = img.width / img.height;

    let drawWidth = window.innerWidth;
    let drawHeight = window.innerHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = window.innerWidth / imgRatio;
      offsetY = (window.innerHeight - drawHeight) / 2;
    } else {
      drawWidth = window.innerHeight * imgRatio;
      offsetX = (window.innerWidth - drawWidth) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  // Draw initial frame
  useEffect(() => {
    if (imagesLoaded > 0) {
      setupCanvas();
      drawFrame(0);
    }
    
    const handleResize = () => {
      setupCanvas();
      drawFrame(Math.min(totalFrames - 1, Math.floor(scrollYProgress.get() * totalFrames)));
    };
    
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [imagesLoaded]);

  // Interpolate frame based on scroll
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Keep it between 0 and 1
    const clampedProg = Math.max(0, Math.min(1, latest));
    const frameIndex = Math.floor(clampedProg * (totalFrames - 1));
    requestAnimationFrame(() => drawFrame(frameIndex));
  });

  return (
    <div className="relative w-full h-full bg-lamborghini-black flex items-center justify-center">
      {imagesLoaded < totalFrames && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-lamborghini-black z-10 text-white">
          <div className="font-orbitron text-lamborghini-green tracking-widest uppercase mb-4 text-sm sm:text-base">
            Initializing Engine
          </div>
          <div className="w-40 sm:w-64 h-1 bg-carbon-gray rounded-full overflow-hidden">
            <div 
              className="h-full bg-lamborghini-green transition-all duration-300"
              style={{ width: `${(imagesLoaded / totalFrames) * 100}%` }}
            ></div>
          </div>
          <div className="font-rajdhani mt-2 text-sm text-gray-400">
            {Math.floor((imagesLoaded / totalFrames) * 100)}%
          </div>
        </div>
      )}
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_#0d0d0d_100%)] opacity-80 pointer-events-none"></div>
    </div>
  );
}
