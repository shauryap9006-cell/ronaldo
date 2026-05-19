"use client";

// MotionBackground — ambient animated gradient background
// Renders a subtle, slow-moving radial gradient that adds depth to the page.
export default function MotionBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        background:
          "radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(201,168,76,0.03) 0%, transparent 50%)",
      }}
    />
  );
}
