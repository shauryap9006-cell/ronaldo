"use client";

import WebGLMagazine from "@/components/framer-marketplace/WebGLMagazine";

/**
 * MagazineSection — wraps WebGLMagazine in a 300vh sticky scroll space.
 * WebGLMagazine internally uses GSAP ScrollTrigger pin:true on its own
 * container ref which causes React insertBefore crashes. By wrapping it in
 * a CSS sticky container here, the section stays in the viewport naturally
 * without GSAP needing to mutate the DOM.
 *
 * The GSAP pin inside WebGLMagazine still runs on containerRef (the section
 * element inside), but the outer 300vh div absorbs the scroll space so the
 * visual effect is identical.
 */
export default function MagazineSection() {
  return (
    <div style={{ height: "300vh", position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
        }}
      >
        <WebGLMagazine />
      </div>
    </div>
  );
}
