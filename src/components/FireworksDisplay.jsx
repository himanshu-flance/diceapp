// FireworksDisplay.js
import { useEffect, useRef } from "react";
import { Fireworks } from "fireworks-js";

export default function FireworksDisplay({ show }) {
  const containerRef = useRef(null);
  const fireworksInstanceRef = useRef(null);

  useEffect(() => {
    if (show && containerRef.current) {
      const options = {
        rocketsPoint: {
          min: 50,
          max: 50,
        },
        hue: {
          min: 0,
          max: 360,
        },
        delay: {
          min: 15,
          max: 30,
        },
        speed: 2,
        acceleration: 1.05,
        friction: 0.95,
        gravity: 1.5,
        particles: 50,
        trace: 3,
        explosion: 5,
        boundaries: {
          top: 50,
          bottom: containerRef.current.clientHeight,
          left: 0,
          right: containerRef.current.clientWidth,
        },
        sound: {
          enable: false,
        },
      };

      fireworksInstanceRef.current = new Fireworks(
        containerRef.current,
        options
      );
      fireworksInstanceRef.current.start();

      return () => {
        fireworksInstanceRef.current?.stop();
      };
    }
  }, [show]);

  if (!show) return null;

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 1000,
        pointerEvents: "none",
      }}
    ></div>
  );
}
