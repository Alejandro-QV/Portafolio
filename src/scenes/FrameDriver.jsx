import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

/**
 * Mueve un <Canvas frameloop="never"> a una frecuencia fija.
 * Los fondos decorativos no necesitan 60 fps: a 30 fps se ven igual y cuestan la mitad.
 * Si el equipo no sostiene la frecuencia objetivo, avisa con onSlow() para bajar la calidad.
 */
export function FrameDriver({ active = true, fps = 30, onSlow }) {
  const advance = useThree((state) => state.advance);

  useEffect(() => {
    if (!active) return undefined;
    const step = 1000 / fps;
    let raf = 0, last = 0, frames = 0, samples = 0, sum = 0;

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (now - last < step - 2) return;
      const dt = now - last;
      last = now;
      frames++;
      // se ignoran los primeros cuadros (compilación de shaders) y los saltos por pestaña oculta
      if (onSlow && frames > 45 && dt < 500) {
        sum += dt; samples++;
        if (samples === 90) {
          if (sum / samples > step * 1.5) onSlow();
          sum = 0; samples = 0;
        }
      }
      advance(now / 1000);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [active, fps, advance, onSlow]);

  return null;
}
