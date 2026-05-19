"use client";

/**
 * GallerySection — sticky-pinned wrapper for the IconicMomentsScene.
 *
 * Why CSS sticky instead of GSAP pin:true?
 * ─────────────────────────────────────────
 * GSAP's `pin: true` wraps the target element in a `.pin-spacer` div at
 * runtime. Because React owns the DOM tree, this causes a
 * "insertBefore: node is not a child of this node" crash during reconciliation.
 * CSS sticky achieves the identical visual result (element fixed in viewport
 * while the parent scroll-space scrolls past it) without touching the DOM.
 */

import dynamic from "next/dynamic";

const IconicMomentsScene = dynamic(
  () =>
    import("@/components/sections/IconicMomentsScene").then(
      (m) => m.IconicMomentsScene
    ),
  {
    ssr: false,
    loading: () => <div style={{ height: "100vh", background: "#000" }} />,
  }
);

export default function GallerySection() {
  return (
    /**
     * Outer div: 350 vh tall — provides the scroll-space the user scrolls
     * through while the inner canvas stays pinned to the top.
     */
    <div style={{ height: "350vh", position: "relative" }}>
      {/**
       * Inner sticky wrapper: stays at top:0 of the viewport for the entire
       * 350vh scroll-space, then naturally leaves the viewport when the parent
       * bottom edge passes the viewport top. No GSAP DOM mutation needed.
       */}
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <IconicMomentsScene />
      </div>
    </div>
  );
}