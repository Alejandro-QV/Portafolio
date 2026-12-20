import { useEffect, useState } from "react";

// Barra de progreso: en modo pila la alimenta el controlador de secciones; en flujo normal, el scroll nativo.
export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const stack = () => document.documentElement.classList.contains("stack-mode");
    const onScroll = () => {
      if (stack()) return;
      const available = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(available > 0 ? window.scrollY / available : 0);
    };
    const onProgress = (event) => setProgress(event.detail.progress);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("portfolio:progress", onProgress);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("portfolio:progress", onProgress);
    };
  }, []);

  return <div className="scroll-progress" role="presentation" style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }} />;
}
