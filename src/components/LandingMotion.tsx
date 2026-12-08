"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "@/app/landing.css";

const svgNamespace = "http://www.w3.org/2000/svg";
let hasPlayedLandingEntrance = false;

export function LandingMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rootElement = rootRef.current;
    if (!rootElement) return;

    const documentRoot = document.documentElement;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const updateHeaderHeight = () => {
      const headerHeight = [".brandbar", ".ann", ".top", "body > header", "header.sticky"].reduce(
        (height, selector) =>
          height +
          (document.querySelector<HTMLElement>(selector)?.offsetHeight ?? 0),
        0,
      );
      documentRoot.style.setProperty("--hdr", `${headerHeight}px`);
    };

    updateHeaderHeight();
    window.addEventListener("resize", updateHeaderHeight);

    let observer: IntersectionObserver | undefined;
    let introFrame = 0;
    let secondIntroFrame = 0;
    const animatedElements = Array.from(
      rootElement.querySelectorAll<HTMLElement>(".col, .rc, .obs"),
    );
    const generatedTraces: SVGElement[] = [];

    const liveTrace = rootElement.querySelector<SVGElement>("#live1");

    const addTrace = (
      host: SVGElement,
      y: number,
      pathDefinition: string,
      repeat: number,
      period: number,
      duration: number,
    ) => {
      for (const [type, clipId] of [
        ["base", "cs"],
        ["hot", "ch"],
      ]) {
        const clip = document.createElementNS(svgNamespace, "g");
        clip.setAttribute("clip-path", `url(#${clipId})`);
        clip.dataset.generatedTrace = "true";

        const position = document.createElementNS(svgNamespace, "g");
        position.setAttribute("transform", `translate(312 ${y})`);

        const moving = document.createElementNS(svgNamespace, "g");
        moving.setAttribute("class", "scroll");
        moving.style.setProperty("--p", `${period}px`);
        moving.style.animationDuration = `${duration}s`;
        if (prefersReducedMotion) {
          moving.style.animation = "none";
        }

        const path = document.createElementNS(svgNamespace, "path");
        path.setAttribute("class", type === "hot" ? "tr hot" : "tr");
        path.setAttribute("d", `M0 0${pathDefinition.repeat(repeat)}`);

        moving.appendChild(path);
        position.appendChild(moving);
        clip.appendChild(position);
        host.appendChild(clip);
        generatedTraces.push(clip);
      }
    };

    if (liveTrace) {
      addTrace(liveTrace, 140, "h8l4-6 4 6h6l3-10 4 26 4-40 4 24h7l4-8 4 8h8", 5, 60, 1.5);
      addTrace(liveTrace, 192, "q10-15 20 0t20 0", 7, 40, 3.2);
      addTrace(
        liveTrace,
        242,
        "c10-14 20-14 30 0s20 8 30 0s20-6 30 0",
        5,
        90,
        6,
      );
    }

    if (!prefersReducedMotion && !hasPlayedLandingEntrance) {
      hasPlayedLandingEntrance = true;
      documentRoot.classList.add("js");

      // Read SVG geometry in one batch before mutating styles to avoid layout thrashing.
      const pendingPathStyles: Array<{
        path: SVGGeometryElement;
        length: number;
        delayMs: number;
      }> = [];
      const pendingWashStyles: Array<{
        shape: SVGElement;
        delayMs: number;
      }> = [];

      for (const svg of rootElement.querySelectorAll<SVGSVGElement>(".art")) {
        const container = svg.closest<HTMLElement>(".col, .rc");
        const column =
          Number(
            container ? getComputedStyle(container).getPropertyValue("--c") : 0,
          ) || 0;
        const paths = svg.querySelectorAll<SVGGeometryElement>(".static .ink");

        paths.forEach((path, index) => {
          let length = 100;
          try {
            length = Math.ceil(path.getTotalLength()) + 2;
          } catch {
            // Some browsers do not expose SVG geometry until it is rendered.
          }
          pendingPathStyles.push({
            path,
            length,
            delayMs: column * 250 + Math.min(index, 36) * 45,
          });
        });

        svg
          .querySelectorAll<SVGElement>(".static .wash, .static .hatch")
          .forEach((shape) => {
            pendingWashStyles.push({
              shape,
              delayMs: column * 250 + 500,
            });
          });
      }

      for (const item of pendingPathStyles) {
        item.path.style.setProperty("--L", String(item.length));
        item.path.style.setProperty("--d", `${item.delayMs}ms`);
      }
      for (const item of pendingWashStyles) {
        item.shape.style.setProperty("--d", `${item.delayMs}ms`);
      }

      introFrame = window.requestAnimationFrame(() => {
        secondIntroFrame = window.requestAnimationFrame(() => {
          rootElement.querySelector("#intro")?.classList.add("go-h");
        });
      });

      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (!entry.isIntersecting) continue;
              entry.target.classList.add("in");
              observer?.unobserve(entry.target);
            }
          },
          { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
        );
        animatedElements.forEach((element) => observer?.observe(element));
      } else {
        animatedElements.forEach((element) => element.classList.add("in"));
      }
    } else if (!prefersReducedMotion) {
      rootElement.querySelector("#intro")?.classList.add("go-h");
      animatedElements.forEach((element) => element.classList.add("in"));
    }

    return () => {
      observer?.disconnect();
      window.cancelAnimationFrame(introFrame);
      window.cancelAnimationFrame(secondIntroFrame);
      window.removeEventListener("resize", updateHeaderHeight);
      documentRoot.classList.remove("js");
      documentRoot.style.removeProperty("--hdr");
      rootElement.querySelector("#intro")?.classList.remove("go-h");
      animatedElements.forEach((element) => element.classList.remove("in"));
      generatedTraces.forEach((trace) => trace.remove());
    };
  }, []);

  return (
    <div className="landing-root" ref={rootRef}>
      {children}
    </div>
  );
}
