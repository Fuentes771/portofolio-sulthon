import { useEffect, useState } from "react";

type KonamiCallback = () => void;

export function useKonamiCode(onKonamiCode?: KonamiCallback, timeoutMs = 5000) {
  const [progress, setProgress] = useState(0);
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    const konamiCode = [
      "ArrowUp", "ArrowUp",
      "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight",
      "ArrowLeft", "ArrowRight",
      "KeyB", "KeyA"
    ];
    let index = 0;
    let timeoutId: NodeJS.Timeout | null = null;

    const reset = () => {
      index = 0;
      setProgress(0);
      if (timeoutId) clearTimeout(timeoutId);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Abaikan di input field
      const target = e.target as HTMLElement;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target.isContentEditable
      ) {
        return;
      }

      if (e.code === konamiCode[index]) {
        index++;
        setProgress(index);

        // Reset timeout sebelumnya
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(reset, timeoutMs);

        if (index === konamiCode.length) {
          if (onKonamiCode) {
            onKonamiCode();
          }
          setActivated(true);
          
          // Reset setelah beberapa detik
          setTimeout(() => {
            setActivated(false);
          }, 5000);
          
          reset();
        }
      } else {
        reset();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [onKonamiCode, timeoutMs]);

  return activated; // Return boolean untuk menunjukkan apakah kode diaktifkan
}