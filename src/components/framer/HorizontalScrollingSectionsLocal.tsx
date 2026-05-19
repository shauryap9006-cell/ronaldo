"use client";

import * as React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HorizontalScrollingSectionsProps {
  children: React.ReactNode;
  layout?: {
    gap?: number;
    insetTop?: number;
    insetBottom?: number;
    insetLeft?: number;
    insetRight?: number;
  };
  behavior?: {
    snap?: boolean;
    appearEffect?: boolean;
  };
  advanced?: {
    disableBelowWidth?: number;
  };
  className?: string;
  style?: React.CSSProperties;
}

export default function HorizontalScrollingSectionsLocal({
  children,
  layout = {},
  behavior = {},
  advanced = {},
  className,
  style
}: HorizontalScrollingSectionsProps) {
  const {
    gap = 20,
    insetTop = 0,
    insetBottom = 0,
    insetLeft = 0,
    insetRight = 0
  } = layout;
  const { snap = false, appearEffect = false } = behavior;
  const { disableBelowWidth = 768 } = advanced;

  const containerRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1440
  );

  const childNodes = useMemo(() => React.Children.toArray(children).filter(Boolean), [children]);
  const panelCount = childNodes.length;

  const getSnapPoints = useCallback(() => {
    const row = rowRef.current;
    const container = containerRef.current;
    if (!row || !container) return [];

    const totalScroll = row.scrollWidth - container.clientWidth;
    if (totalScroll <= 0) return [];

    return panelRefs.current.filter(Boolean).map((panel, panelIndex) => {
      if (!panel) return 0;
      let offset = 0;
      for (let index = 0; index < panelIndex; index++) {
        const prevPanel = panelRefs.current[index];
        if (prevPanel) {
          offset += prevPanel.offsetWidth + gap;
        }
      }
      return offset / totalScroll;
    });
  }, [gap]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    }

    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let frame = 0;
    const onResize = () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        setWindowWidth(window.innerWidth);
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    if (!appearEffect || reducedMotion || panelCount < 1) return;

    const panels = panelRefs.current.filter(Boolean);
    if (panels.length === 0) return;

    gsap.set(panels, { opacity: 0, y: 30 });
    gsap.to(panels, {
      opacity: 1,
      y: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
      delay: 0.15
    });

    return () => {
      gsap.killTweensOf(panels);
      gsap.set(panels, { clearProps: "opacity,y" });
    };
  }, [appearEffect, panelCount, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || panelCount < 2 || windowWidth < disableBelowWidth) return;

    const container = containerRef.current;
    const row = rowRef.current;
    if (!container || !row) return;

    const context = gsap.context(() => {
      const totalScroll = row.scrollWidth - container.clientWidth;
      if (totalScroll <= 0) return;

      const updateActiveIndex = () => {
        const scrollX = Math.abs((gsap.getProperty(row, "x") as number) || 0);
        let accumulatedWidth = 0;

        for (let index = 0; index < panelCount; index++) {
          const panel = panelRefs.current[index];
          if (!panel) continue;

          accumulatedWidth += panel.offsetWidth + gap;
          if (scrollX < accumulatedWidth - panel.offsetWidth / 2) {
            if (activeIndexRef.current !== index) {
              activeIndexRef.current = index;
              setActiveIndex(index);
            }
            break;
          }
        }
      };

      const snapPoints = snap ? getSnapPoints() : null;

      gsap.to(row, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: `+=${totalScroll}`,
          scrub: snap ? 0.6 : true,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: updateActiveIndex,
          snap:
            snap && snapPoints
              ? {
                  snapTo: (value: number) => {
                    let nearest = snapPoints[0] ?? 0;
                    let minDiff = Math.abs(value - nearest);
                    for (const point of snapPoints) {
                      const diff = Math.abs(value - point);
                      if (diff < minDiff) {
                        minDiff = diff;
                        nearest = point;
                      }
                    }
                    return nearest;
                  },
                  duration: { min: 0.15, max: 0.35 },
                  delay: 0,
                  ease: "power2.out"
                }
              : undefined
        }
      });
    }, container);

    return () => context.revert();
  }, [disableBelowWidth, gap, getSnapPoints, panelCount, reducedMotion, snap, windowWidth]);

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent) => {
      if (!snap) return;

      const tag = (event.target as HTMLElement)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if ((event.target as HTMLElement)?.isContentEditable) return;

      const container = containerRef.current;
      const row = rowRef.current;
      if (!container || !row) return;

      const trigger = ScrollTrigger.getAll().find((item) => item.trigger === container);
      if (!trigger) return;

      const currentProgress = trigger.progress;
      const snapPoints = getSnapPoints();

      if (event.key === "ArrowRight") {
        event.preventDefault();
        const nextPoint = snapPoints.find((point) => point > currentProgress + 0.01);
        if (nextPoint !== undefined) {
          const targetScroll = trigger.start + nextPoint * (trigger.end - trigger.start);
          window.scrollTo({ top: targetScroll, behavior: "smooth" });
        }
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        const prevPoint = [...snapPoints].reverse().find((point) => point < currentProgress - 0.01);
        if (prevPoint !== undefined) {
          const targetScroll = trigger.start + prevPoint * (trigger.end - trigger.start);
          window.scrollTo({ top: targetScroll, behavior: "smooth" });
        }
      }
    },
    [getSnapPoints, snap]
  );

  if (panelCount === 0) {
    return (
      <div
        style={{
          width: "100%",
          height: "100%",
          border: "1px dashed rgba(255,255,255,0.25)",
          borderRadius: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "rgba(255,255,255,0.5)",
          fontSize: 14
        }}
      >
        Add panels to Horizontal Scrolling Sections
      </div>
    );
  }

  if (reducedMotion || windowWidth < disableBelowWidth) {
    return (
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap, ...style }} className={className}>
        {childNodes.map((child, index) => (
          <div key={index} style={{ width: "100%", minHeight: "80vh", overflow: "hidden" }}>
            {child}
          </div>
        ))}
      </div>
    );
  }

  return (
    <>
      <style>{`
        [data-hss-container]:focus-visible {
          outline: 2px solid currentColor;
          outline-offset: -2px;
        }
      `}</style>
      <div
        ref={containerRef}
        data-hss-container
        role="region"
        aria-roledescription="carousel"
        aria-label="Horizontal scrolling panels"
        tabIndex={snap ? 0 : -1}
        onKeyDown={handleKeyDown}
        className={className}
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          overflow: "hidden",
          ...style
        }}
      >
        <div
          aria-live="polite"
          aria-atomic="true"
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            overflow: "hidden",
            clip: "rect(0,0,0,0)",
            whiteSpace: "nowrap",
            border: 0
          }}
        >
          Panel {activeIndex + 1} of {panelCount}
        </div>

        <div
          ref={rowRef}
          data-hss-row
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "nowrap",
            height: "100%",
            gap,
            paddingTop: insetTop,
            paddingBottom: insetBottom,
            paddingLeft: insetLeft,
            boxSizing: "border-box",
            willChange: "transform",
            backfaceVisibility: "hidden"
          }}
        >
          {childNodes.map((child, index) => (
            <div
              key={index}
              ref={(element) => {
                panelRefs.current[index] = element;
              }}
              data-hss-panel
              role="group"
              aria-roledescription="slide"
              aria-label={`Panel ${index + 1} of ${panelCount}`}
              style={{
                flex: "none",
                height: "100%",
                overflow: "hidden"
              }}
            >
              {child}
            </div>
          ))}

          {insetRight > 0 ? <div aria-hidden="true" style={{ flex: "none", width: insetRight }} /> : null}
        </div>
      </div>
    </>
  );
}
