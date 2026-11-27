"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { frameImages, FRAME_COUNT } from "@/data/frames";
import { Overlay } from "./Overlay";
import { Loader2 } from "lucide-react";

export function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loadedCount, setLoadedCount] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);
  const currentFrameRef = useRef<number>(0);

  // Scroll mapping using Framer Motion
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Draw frame onto canvas with object-fit: cover logic and High-DPI support
  const renderFrame = useCallback((img: HTMLImageElement | undefined) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;

    // Adjust canvas resolution for retina sharpness
    if (canvas.width !== displayWidth * dpr || canvas.height !== displayHeight * dpr) {
      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Object-fit: cover math
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = displayWidth / displayHeight;

    let drawWidth: number;
    let drawHeight: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasRatio > imgRatio) {
      drawWidth = displayWidth;
      drawHeight = displayWidth / imgRatio;
      offsetX = 0;
      offsetY = (displayHeight - drawHeight) / 2;
    } else {
      drawWidth = displayHeight * imgRatio;
      drawHeight = displayHeight;
      offsetX = (displayWidth - drawWidth) / 2;
      offsetY = 0;
    }

    // Fill background with exact deep frame color
    ctx.fillStyle = "#06080d";
    ctx.fillRect(0, 0, displayWidth, displayHeight);

    // Draw the image
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    ctx.restore();
  }, []);

  // Preload all frames sequentially to prevent flickering/white flashes
  useEffect(() => {
    let isCancelled = false;
    const loadedImages: HTMLImageElement[] = new Array(FRAME_COUNT);
    let count = 0;

    // Load initial 5 frames first for rapid first-paint
    frameImages.forEach((src, index) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        if (isCancelled) return;
        loadedImages[index] = img;
        count++;
        setLoadedCount(count);

        // Once first frame is loaded, render it immediately
        if (index === 0 && canvasRef.current) {
          renderFrame(img);
        }

        if (count >= Math.min(15, FRAME_COUNT)) {
          setIsReady(true);
        }
      };
      img.onerror = () => {
        if (isCancelled) return;
        count++;
        setLoadedCount(count);
      };
    });

    setImages(loadedImages);

    return () => {
      isCancelled = true;
    };
  }, [renderFrame]);

  // Sync frame drawing with Framer Motion scroll progress
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (images.length === 0) return;

    // Map scroll progress (0 to 1) to frame index (0 to FRAME_COUNT - 1)
    const rawFrame = Math.floor(latest * (FRAME_COUNT - 1));
    const targetIndex = Math.max(0, Math.min(FRAME_COUNT - 1, rawFrame));

    if (targetIndex !== currentFrameRef.current) {
      currentFrameRef.current = targetIndex;
      // If target frame is not loaded yet, fallback to nearest available loaded frame
      let frameToDraw = images[targetIndex];
      if (!frameToDraw || !frameToDraw.complete) {
        for (let i = targetIndex; i >= 0; i--) {
          if (images[i] && images[i].complete) {
            frameToDraw = images[i];
            break;
          }
        }
      }
      if (frameToDraw) {
        requestAnimationFrame(() => renderFrame(frameToDraw));
      }
    }
  });

  // Handle resize events
  useEffect(() => {
    const handleResize = () => {
      const currentImg = images[currentFrameRef.current] || images[0];
      if (currentImg && currentImg.complete) {
        renderFrame(currentImg);
      }
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [images, renderFrame]);

  const loadPercent = Math.round((loadedCount / FRAME_COUNT) * 100);

  return (
    <div
      ref={containerRef}
      id="canvas-hero"
      className="relative w-full h-[500vh] bg-[#06080d]"
    >
      {/* Sticky viewport container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas renderer */}
        <canvas
          ref={canvasRef}
          className="w-full h-full block cursor-default"
          style={{ imageRendering: "auto" }}
        />

        {/* Cinematic Atmospheric Lighting & Gradient Blending Masks */}
        <div className="pointer-events-none absolute inset-0 bg-radial-gradient opacity-60" />
        <div className="pointer-events-none absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[#06080d] via-[#06080d]/70 to-transparent" />
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-[#06080d] via-[#06080d]/80 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#06080d]/40 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#06080d]/40 to-transparent" />

        {/* Loading Progress Indicator (Smoothed out on first load) */}
        {!isReady && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#06080d]/95 backdrop-blur-md transition-opacity duration-700">
            <div className="flex flex-col items-center gap-4">
              <div className="relative flex items-center justify-center">
                <Loader2 className="w-10 h-10 text-indigo-500 animate-spin" />
                <span className="absolute text-[10px] font-mono text-indigo-300">
                  TK
                </span>
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-slate-300 tracking-wider uppercase">
                  Buffering Cinematic Experience
                </p>
                <p className="text-xs font-mono text-slate-500 mt-1">
                  {loadPercent}% loaded ({loadedCount}/{FRAME_COUNT} frames)
                </p>
              </div>
              {/* Progress bar */}
              <div className="w-48 h-1 bg-slate-800 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 transition-all duration-150 ease-out"
                  style={{ width: `${loadPercent}%` }}
                />
              </div>
            </div>
          </div>
        )}

        {/* Parallax Overlay Texts */}
        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}
