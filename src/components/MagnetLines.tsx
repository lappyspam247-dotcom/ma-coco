import React, { useRef, useEffect, useState } from 'react';

export interface MagnetLinesProps {
  rows?: number;
  columns?: number;
  containerClassName?: string;
  lineWidth?: string;
  lineHeight?: string;
  baseColor?: string;
  activeColor?: string;
  bgColor?: string;
  activeDistance?: number;
}

export default function MagnetLines({
  rows = 14,
  columns = 24,
  containerClassName = '',
  lineWidth = '3px',
  lineHeight = '24px',
  baseColor = 'rgba(139, 92, 26, 0.18)', // subtle mocha/caramel
  activeColor = '#fbbf24', // golden glow
  bgColor = 'transparent',
  activeDistance = 180,
}: MagnetLinesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<(HTMLDivElement | null)[]>([]);
  
  // Track screensize to dynamically reduce lines on mobile for super responsive, lightweight performance
  const [gridSize, setGridSize] = useState({ r: rows, c: columns });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        // Mobile layout: lower count so it is extremely dense but lightweight
        setGridSize({ r: 8, c: 12 });
      } else if (width < 1024) {
        // Tablet layout
        setGridSize({ r: 10, c: 18 });
      } else {
        // Desktop full layout
        setGridSize({ r: rows, c: columns });
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [rows, columns]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handlePointerMove = (e: PointerEvent) => {
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      linesRef.current.forEach((line) => {
        if (!line) return;

        const lineRect = line.getBoundingClientRect();
        // Calculate center of the rod segment
        const centerX = lineRect.left + lineRect.width / 2;
        const centerY = lineRect.top + lineRect.height / 2;

        const dx = mouseX - centerX;
        const dy = mouseY - centerY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Convert coordinates to degrees
        const angleRad = Math.atan2(dy, dx);
        const angleDeg = (angleRad * 180) / Math.PI;

        if (dist < activeDistance) {
          // Smooth interpolation of scale based on proximity to represent rich gooey magnetism
          const proximityRatio = 1 - (dist / activeDistance);
          const currentScale = 1 + proximityRatio * 0.45;
          line.style.backgroundColor = activeColor;
          line.style.transform = `rotate(${angleDeg}deg) scale(${currentScale})`;
          line.style.boxShadow = `0 0 10px rgba(251, 191, 36, ${proximityRatio * 0.4})`;
        } else {
          line.style.backgroundColor = baseColor;
          // Slowly face the center or default orientation, smooth scale back to 1
          line.style.transform = `rotate(${angleDeg}deg) scale(1)`;
          line.style.boxShadow = 'none';
        }
      });
    };

    // Calculate default rotation patterns on load (make them point slightly toward the center)
    const initializeLines = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      linesRef.current.forEach((line) => {
        if (!line) return;
        const lineRect = line.getBoundingClientRect();
        const lX = lineRect.left + lineRect.width / 2;
        const lY = lineRect.top + lineRect.height / 2;
        
        const dx = centerX - lX;
        const dy = centerY - lY;
        const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

        line.style.transform = `rotate(${angleDeg}deg)`;
      });
    };

    // Attach listener globally to document or parent segment for full container responsiveness
    document.addEventListener('pointermove', handlePointerMove);
    
    // Tiny timeout to let elements lay out
    const initTimeout = setTimeout(initializeLines, 100);

    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      clearTimeout(initTimeout);
    };
  }, [gridSize, baseColor, activeColor, activeDistance]);

  const totalLines = gridSize.r * gridSize.c;

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 select-none overflow-hidden ${containerClassName}`}
      style={{
        backgroundColor: bgColor,
        display: 'grid',
        gridTemplateColumns: `repeat(${gridSize.c}, minmax(0, 1fr))`,
        gridTemplateRows: `repeat(${gridSize.r}, minmax(0, 1fr))`,
        pointerEvents: 'none', // clicks pass through to background buttons
      }}
    >
      {Array.from({ length: totalLines }).map((_, index) => (
        <div
          key={index}
          className="flex items-center justify-center w-full h-full"
        >
          <div
            ref={(el) => {
              linesRef.current[index] = el;
            }}
            className="transition-shadow duration-300 ease-out"
            style={{
              width: lineWidth,
              height: lineHeight,
              backgroundColor: baseColor,
              borderRadius: '9999px',
              transformOrigin: 'center center',
              transition: 'background-color 0.4s ease, transform 0.08s ease-out',
            }}
          />
        </div>
      ))}
    </div>
  );
}
