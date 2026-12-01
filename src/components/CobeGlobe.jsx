import React, { useEffect, useRef, useState } from "react";
import createGlobe from "cobe";

export default function CobeGlobe({
  baseColor = [1, 1, 1],
  markerColor = [0.1, 0.5, 1],
  glowColor = [0.85, 0.92, 0.88],
  arcColor = [0.1, 0.5, 1],
  dark = 0,
}) {
  const canvasRef = useRef(null);
  const wrapperRef = useRef(null);
  const pointerInteracting = useRef(null);
  const dragOffset = useRef(0);
  const [size, setSize] = useState(500);
  const [isNearViewport, setIsNearViewport] = useState(false);

  // Lazy-activate WebGL globe only when approaching viewport so initial page load stays unblocked
  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsNearViewport(entries[0].isIntersecting);
      },
      { rootMargin: '250px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Responsive wrapper sizing
  useEffect(() => {
    if (!wrapperRef.current) return;
    const observer = new ResizeObserver((entries) => {
      if (entries[0] && entries[0].contentRect.width > 0) {
        setSize(entries[0].contentRect.width);
      }
    });
    observer.observe(wrapperRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isNearViewport || !canvasRef.current || size === 0) return;

    let phi = 0;
    
    // Create globe with modern v2 API options
    const globe = createGlobe(canvasRef.current, {
      devicePixelRatio: 2,
      width: size * 2,
      height: size * 2,
      phi: 0,
      theta: 0.25,
      dark: dark,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: baseColor,
      markerColor: markerColor,
      glowColor: glowColor,
      markers: [
        { location: [19.033, 72.8996], size: 0.08 },   // Mumbai / JNPT, India
        { location: [34.0522, -118.2437], size: 0.05 }, // USA (Los Angeles)
        { location: [40.7128, -74.0060], size: 0.05 },  // USA (New York)
        { location: [43.6532, -79.3832], size: 0.05 },  // Canada (Toronto)
        { location: [51.5072, -0.1276], size: 0.05 },   // UK (London)
        { location: [51.9225, 4.4791], size: 0.05 },    // Netherlands (Rotterdam)
        { location: [53.5511, 9.9937], size: 0.05 },    // Germany (Hamburg)
        { location: [25.2048, 55.2708], size: 0.05 },   // UAE (Jebel Ali)
        { location: [21.4858, 39.1925], size: 0.05 },   // Saudi Arabia (Jeddah)
        { location: [1.3521, 103.8198], size: 0.05 },   // Singapore
        { location: [35.6762, 139.6503], size: 0.05 },  // Japan (Tokyo)
        { location: [-33.8688, 151.2093], size: 0.05 }, // Australia (Sydney)
        { location: [-33.9249, 18.4241], size: 0.05 },  // South Africa (Cape Town)
      ],
      arcs: [
        { from: [19.033, 72.8996], to: [34.0522, -118.2437], color: arcColor },
        { from: [19.033, 72.8996], to: [40.7128, -74.0060], color: arcColor },
        { from: [19.033, 72.8996], to: [43.6532, -79.3832], color: arcColor },
        { from: [19.033, 72.8996], to: [51.5072, -0.1276], color: arcColor },
        { from: [19.033, 72.8996], to: [51.9225, 4.4791], color: arcColor },
        { from: [19.033, 72.8996], to: [53.5511, 9.9937], color: arcColor },
        { from: [19.033, 72.8996], to: [25.2048, 55.2708], color: arcColor },
        { from: [19.033, 72.8996], to: [21.4858, 39.1925], color: arcColor },
        { from: [19.033, 72.8996], to: [1.3521, 103.8198], color: arcColor },
        { from: [19.033, 72.8996], to: [35.6762, 139.6503], color: arcColor },
        { from: [19.033, 72.8996], to: [-33.8688, 151.2093], color: arcColor },
        { from: [19.033, 72.8996], to: [-33.9249, 18.4241], color: arcColor },
      ],
      arcColor: arcColor,
      arcWidth: 1.5,
    });

    // Modern manual animation loop replacing deprecated onRender
    let raf;
    const animate = () => {
      if (pointerInteracting.current === null) {
        phi += 0.035; // Rapid, energetic spin
      }
      // Mutate via the update() API
      globe.update({ phi: phi + dragOffset.current });
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      globe.destroy();
    };
  }, [isNearViewport, size, dark, JSON.stringify(baseColor), JSON.stringify(markerColor), JSON.stringify(glowColor), JSON.stringify(arcColor)]);

  return (
    <div ref={wrapperRef} style={{ width: '100%', aspectRatio: '1/1', position: 'relative' }}>
      <canvas
        ref={canvasRef}
        style={{ width: "100%", height: "100%", cursor: "grab", display: "block" }}
        onPointerDown={(e) => {
          pointerInteracting.current = e.clientX - dragOffset.current * 200;
          if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
        }}
        onPointerUp={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerOut={() => {
          pointerInteracting.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
        onPointerMove={(e) => {
          if (pointerInteracting.current !== null) {
            dragOffset.current = (e.clientX - pointerInteracting.current) / 200;
          }
        }}
      />
    </div>
  );
}
