"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export default function VantaBackground() {
  const vantaRef = useRef(null);
  const [vantaEffect, setVantaEffect] = useState(null);

  useEffect(() => {
    let vanta;

    const loadVanta = async () => {
      const VANTA = await import("vanta/dist/vanta.fog.min");

      if (!vantaEffect) {
        vanta = VANTA.default({
          el: vantaRef.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200.00,
          minWidth: 200.00,
          highlightColor: 0xffffff,
          midtoneColor: 0xffffff,
          lowlightColor: 0xf70fc1,
          baseColor: 0xffffff,
          blurFactor: 0.78,
          speed: 1.70,
          zoom: 2.00
        });
        setVantaEffect(vanta);
      }
    };

    loadVanta();

    return () => {
      if (vantaEffect) vantaEffect.destroy();
    };
  }, [vantaEffect]);

  return <div ref={vantaRef} className="fixed top-0 left-0 w-full h-full -z-10" />;
}
