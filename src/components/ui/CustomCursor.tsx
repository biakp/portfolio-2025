"use client";

import { useEffect, useRef } from "react";

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";

const HOT_SELECTOR = [
  "a[href]",
  "button",
  "[role='button']",
  "[role='tab']",
  "[role='switch']",
  "summary",
  "label",
  "input[type='button']",
  "input[type='submit']",
  "input[type='reset']",
  "input[type='checkbox']",
  "input[type='radio']",
].join(",");

const TEXT_ENTRY_SELECTOR = [
  "textarea",
  "select",
  "[contenteditable='true']",
  "input:not([type='button']):not([type='submit']):not([type='reset']):not([type='checkbox']):not([type='radio']):not([type='range']):not([type='file']):not([type='image'])",
].join(",");

/**
 * HUD reticle that follows the pointer on fine-pointer devices.
 * Position writes stay on the compositor (transform + rAF). Touch and
 * reduced-motion sessions keep the native cursor.
 */
export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reticleRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const burstRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const reticle = reticleRef.current;
    const trail = trailRef.current;
    const burst = burstRef.current;
    if (!root || !reticle || !trail || !burst) return;

    const fine = window.matchMedia(FINE_POINTER);
    const reduce = window.matchMedia(REDUCE_MOTION);
    const html = document.documentElement;

    let enabled = false;
    let raf = 0;
    let visible = false;
    let hot = false;
    let text = false;
    let hasPointer = false;
    let pointerX = 0;
    let pointerY = 0;
    let trailX = 0;
    let trailY = 0;
    let pressTimer = 0;
    let pressFrame = 0;

    const setEnabled = () => {
      enabled = fine.matches && !reduce.matches;
      html.classList.toggle("custom-cursor", enabled);
      if (!enabled) {
        visible = false;
        delete root.dataset.active;
        delete root.dataset.hot;
        delete root.dataset.text;
        delete root.dataset.down;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const syncTarget = (target: EventTarget | null) => {
      if (!(target instanceof Element)) return;
      const isText = Boolean(target.closest(TEXT_ENTRY_SELECTOR));
      const isHot = !isText && Boolean(target.closest(HOT_SELECTOR));
      if (isText !== text) {
        text = isText;
        if (isText) root.dataset.text = "true";
        else delete root.dataset.text;
      }
      if (isHot !== hot) {
        hot = isHot;
        if (isHot) root.dataset.hot = "true";
        else delete root.dataset.hot;
      }
    };

    const tick = () => {
      trailX += (pointerX - trailX) * 0.16;
      trailY += (pointerY - trailY) * 0.16;
      reticle.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
      trail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
      const dx = pointerX - trailX;
      const dy = pointerY - trailY;
      if (dx * dx + dy * dy > 0.2) {
        raf = requestAnimationFrame(tick);
      } else {
        trail.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
        raf = 0;
      }
    };

    const queue = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const show = () => {
      if (visible) return;
      visible = true;
      root.dataset.active = "true";
    };

    const hide = () => {
      visible = false;
      hot = false;
      text = false;
      delete root.dataset.active;
      delete root.dataset.hot;
      delete root.dataset.text;
    };

    const onMove = (event: PointerEvent) => {
      if (!enabled || event.pointerType === "touch") return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!hasPointer) {
        hasPointer = true;
        trailX = pointerX;
        trailY = pointerY;
      }
      show();
      syncTarget(event.target);
      queue();
    };

    const onOver = (event: PointerEvent) => {
      if (!enabled || event.pointerType === "touch") return;
      syncTarget(event.target);
    };

    const onDown = (event: PointerEvent) => {
      if (!enabled || event.pointerType === "touch") return;
      delete root.dataset.down;
      cancelAnimationFrame(pressFrame);
      // Two frames so the snap transition restarts without reading layout.
      pressFrame = requestAnimationFrame(() => {
        pressFrame = requestAnimationFrame(() => {
          if (!enabled) return;
          root.dataset.down = "true";
        });
      });
      window.clearTimeout(pressTimer);
      pressTimer = window.setTimeout(() => {
        delete root.dataset.down;
      }, 180);
      burst.animate(
        [
          { transform: "translate(-50%, -50%) scale(0.45)", opacity: 0.95 },
          { transform: "translate(-50%, -50%) scale(1.9)", opacity: 0 },
        ],
        { duration: 440, easing: "cubic-bezier(.16, 1, .3, 1)" },
      );
    };

    setEnabled();
    fine.addEventListener("change", setEnabled);
    reduce.addEventListener("change", setEnabled);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);
    window.addEventListener("blur", hide);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      cancelAnimationFrame(pressFrame);
      window.clearTimeout(pressTimer);
      html.classList.remove("custom-cursor");
      fine.removeEventListener("change", setEnabled);
      reduce.removeEventListener("change", setEnabled);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("mouseleave", hide);
      window.removeEventListener("blur", hide);
    };
  }, []);

  return (
    <div ref={rootRef} className="cyber-cursor" aria-hidden="true">
      <div ref={trailRef} className="cyber-cursor__trail">
        <span className="cyber-cursor__glow" />
      </div>
      <div ref={reticleRef} className="cyber-cursor__reticle">
        <span className="cyber-cursor__ring" />
        <span className="cyber-cursor__bracket cyber-cursor__bracket--nw" />
        <span className="cyber-cursor__bracket cyber-cursor__bracket--ne" />
        <span className="cyber-cursor__bracket cyber-cursor__bracket--sw" />
        <span className="cyber-cursor__bracket cyber-cursor__bracket--se" />
        <span className="cyber-cursor__cross" />
        <span className="cyber-cursor__dot" />
        <span ref={burstRef} className="cyber-cursor__burst" />
      </div>
    </div>
  );
}
