import { useEffect } from "react";

export function useCandleCursor() {
  useEffect(() => {
    function handlePointerMove(event) {
      document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
    }

    window.addEventListener("pointermove", handlePointerMove);

    // Cleanup listener when component unmounts
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);
}