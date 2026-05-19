"use client";

// GlobalClickSound — plays a subtle click audio on every mouse click.
// Kept minimal: no-ops gracefully if AudioContext is unavailable.
import { useEffect } from "react";

let sharedCtx: AudioContext | null = null;

export default function GlobalClickSound() {
  useEffect(() => {
    const handleClick = () => {
      try {
        if (!sharedCtx) {
          sharedCtx = new AudioContext();
        }
        
        // Resume context if suspended (common browser policy)
        if (sharedCtx.state === 'suspended') {
          sharedCtx.resume();
        }

        const osc = sharedCtx.createOscillator();
        const gain = sharedCtx.createGain();
        osc.connect(gain);
        gain.connect(sharedCtx.destination);
        osc.frequency.setValueAtTime(1200, sharedCtx.currentTime);
        gain.gain.setValueAtTime(0.04, sharedCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, sharedCtx.currentTime + 0.08);
        osc.start(sharedCtx.currentTime);
        osc.stop(sharedCtx.currentTime + 0.08);
      } catch {
        // AudioContext not available — silently skip
      }
    };

    window.addEventListener("click", handleClick, { passive: true });
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return null;
}
