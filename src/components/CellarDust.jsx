import { useEffect, useState } from "react";

export default function CellarDust() {
  const [specks, setSpecks] = useState([]);

  useEffect(() => {
    let spawnTimer;
    let clearTimer;

    function triggerBurst() {
      const burstId = Date.now();
      // Randomize how heavy the ceiling tremor is (12 to 20 specks)
      const count = 12 + Math.floor(Math.random() * 9);
      // Cluster the dust slightly around a random spot on the ceiling
      const clusterCenter = 15 + Math.random() * 70;

      const newSpecks = Array.from({ length: count }, (_, index) => {
        const spread = (Math.random() - 0.5) * 45;
        return {
          id: `${burstId}-${index}`,
          left: Math.max(2, Math.min(98, clusterCenter + spread)),
          size: 2 + Math.random() * 3,          // 2px to 5px specks
          duration: 3.0 + Math.random() * 2.4,  // 3.0s to 5.4s fall time
          delay: Math.random() * 0.85,          // Staggered release
          driftX: (Math.random() - 0.5) * 55,   // Gentle air-current sway
          opacity: 0.22 + Math.random() * 0.45,
        };
      });

      setSpecks(newSpecks);

      // Remove specks after the slowest one finishes (5.4s + 0.85s = ~6.3s)
      clearTimer = setTimeout(() => {
        setSpecks([]);
      }, 6500);

      // Wait 9 to 17 seconds before the next intermittent dust burst
      const nextWaitMs = 9000 + Math.random() * 8000;
      spawnTimer = setTimeout(triggerBurst, nextWaitMs);
    }

    // Fire the first burst 1.5s after page load so you can verify it immediately
    spawnTimer = setTimeout(triggerBurst, 1500);

    // Cleanup function runs automatically if the component unmounts
    return () => {
      clearTimeout(spawnTimer);
      clearTimeout(clearTimer);
    };
  }, []);

  return (
    <div className="dust-layer" aria-hidden="true">
      {specks.map((speck) => (
        <span
          key={speck.id}
          className="dust-speck"
          style={{
            left: `${speck.left}%`,
            width: `${speck.size}px`,
            height: `${speck.size}px`,
            "--duration": `${speck.duration}s`,
            "--delay": `${speck.delay}s`,
            "--drift-x": `${speck.driftX}px`,
            "--max-opacity": speck.opacity,
          }}
        />
      ))}
    </div>
  );
}