import {
  applyStickerCssVars,
  computeStickerA11y,
  computeStickerCssVars,
  normalizeStickerSize,
  normalizeStickerSpeed,
  resolveStickerIterations,
} from "./runtime";
import type { ReducedMotionMode, StickerOptions, StickerTrigger } from "./types";

export interface StickerControllerConfig extends StickerOptions {
  stickerId: string;
  defaultDurationMs: number;
  defaultTrigger?: StickerTrigger;
}

export interface StickerControllerHandle {
  update: (next: Partial<StickerControllerConfig>) => void;
  replay: () => void;
  destroy: () => void;
}

/**
 * Framework-agnostic DOM controller for Vanilla JS, Web Components (<ani-stix>),
 * and Vue directives/wrappers.
 */
export function attachStickerController(
  element: HTMLElement | SVGElement,
  initialConfig: StickerControllerConfig
): StickerControllerHandle {
  let config: StickerControllerConfig = { ...initialConfig };
  let isHovered = false;
  let isClickActive = false;
  let isInView = false;
  let clickTimer: ReturnType<typeof setTimeout> | null = null;
  let observer: IntersectionObserver | null = null;

  const getTrigger = (): StickerTrigger =>
    config.trigger ?? config.defaultTrigger ?? "loop";

  const getReducedMotion = (): ReducedMotionMode =>
    config.reducedMotion ?? "auto";

  const syncDom = () => {
    const trigger = getTrigger();
    const speed = normalizeStickerSpeed(config.speed);
    const vars = computeStickerCssVars({
      speed,
      loop: config.loop,
      trigger,
      palette: config.palette,
    });

    applyStickerCssVars(element, vars);

    const size = normalizeStickerSize(config.size);
    element.setAttribute("width", size);
    element.setAttribute("height", size);

    const a11y = computeStickerA11y({
      label: config.label,
      decorative: config.decorative,
    });

    if (a11y.role) element.setAttribute("role", a11y.role);
    else element.removeAttribute("role");

    if (a11y["aria-label"]) element.setAttribute("aria-label", a11y["aria-label"]);
    else element.removeAttribute("aria-label");

    if (a11y["aria-hidden"]) element.setAttribute("aria-hidden", "true");
    else element.removeAttribute("aria-hidden");

    let playing = false;
    if (typeof config.playing === "boolean") {
      playing = config.playing;
    } else if (trigger === "loop" || trigger === "mount") {
      playing = true;
    } else if (trigger === "hover") {
      playing = isHovered;
    } else if (trigger === "click") {
      playing = isClickActive;
    } else if (trigger === "inView") {
      playing = isInView;
    }

    element.setAttribute("data-stix-id", config.stickerId);
    element.setAttribute("data-stix-trigger", trigger);
    element.setAttribute("data-stix-state", playing ? "playing" : "idle");
    element.setAttribute("data-stix-rm", getReducedMotion());

    if (trigger === "click" && a11y["aria-hidden"] !== true) {
      if (!element.hasAttribute("tabindex")) {
        element.setAttribute("tabindex", "0");
      }
      element.style.cursor = "pointer";
    } else {
      element.style.cursor = "";
    }
  };

  const restartAnimations = () => {
    const stage = element.querySelector("[data-stix-stage]") as
      | SVGElement
      | HTMLElement
      | null;
    if (!stage) return;
    // Brief reflow toggle resets CSS animations cleanly in DOM/WC contexts
    const prev = stage.style.display;
    stage.style.display = "none";
    void element.getBoundingClientRect();
    stage.style.display = prev;
  };

  const triggerClickPlay = () => {
    if (clickTimer) clearTimeout(clickTimer);
    const trigger = getTrigger();
    const isLooping =
      resolveStickerIterations(trigger, config.loop) === "infinite";

    if (isLooping && isClickActive) {
      isClickActive = false;
      syncDom();
      return;
    }

    isClickActive = true;
    syncDom();
    restartAnimations();

    if (!isLooping) {
      const safeSpeed = normalizeStickerSpeed(config.speed);
      const cycleMs = Math.ceil(config.defaultDurationMs / safeSpeed) + 60;
      clickTimer = setTimeout(() => {
        isClickActive = false;
        syncDom();
      }, cycleMs);
    }
  };

  const setupObserver = () => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
    if (getTrigger() !== "inView" || typeof IntersectionObserver === "undefined") {
      return;
    }
    const isLooping =
      resolveStickerIterations("inView", config.loop) === "infinite";
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            isInView = true;
            syncDom();
            if (!isLooping) observer?.disconnect();
          } else if (isLooping) {
            isInView = false;
            syncDom();
          }
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(element);
  };

  const onEnter = () => {
    if (getTrigger() === "hover") {
      isHovered = true;
      syncDom();
    }
  };
  const onLeave = () => {
    if (getTrigger() === "hover") {
      isHovered = false;
      syncDom();
    }
  };
  const onClick = () => {
    if (getTrigger() === "click") triggerClickPlay();
  };
  const onKeyDown = (e: Event) => {
    const ke = e as KeyboardEvent;
    if (getTrigger() === "click" && (ke.key === "Enter" || ke.key === " ")) {
      ke.preventDefault();
      triggerClickPlay();
    }
  };

  element.addEventListener("mouseenter", onEnter);
  element.addEventListener("mouseleave", onLeave);
  element.addEventListener("focus", onEnter);
  element.addEventListener("blur", onLeave);
  element.addEventListener("click", onClick);
  element.addEventListener("keydown", onKeyDown);

  syncDom();
  setupObserver();

  return {
    update(next) {
      const prevTrigger = getTrigger();
      config = { ...config, ...next };
      syncDom();
      if (getTrigger() !== prevTrigger) {
        setupObserver();
      }
    },
    replay() {
      restartAnimations();
    },
    destroy() {
      if (clickTimer) clearTimeout(clickTimer);
      observer?.disconnect();
      element.removeEventListener("mouseenter", onEnter);
      element.removeEventListener("mouseleave", onLeave);
      element.removeEventListener("focus", onEnter);
      element.removeEventListener("blur", onLeave);
      element.removeEventListener("click", onClick);
      element.removeEventListener("keydown", onKeyDown);
    },
  };
}

