// Scroll-driven helpers shared by the journal pages.

import { useEffect, useRef, useState, type RefObject } from "react";

/** Calls `fn` once per animation frame while the page scrolls or resizes. */
export function useScrollFrame(fn: () => void) {
    const ref = useRef(fn);
    useEffect(() => {
        ref.current = fn;
    });
    useEffect(() => {
        let raf = 0;
        const tick = () => {
            raf = 0;
            ref.current();
        };
        const on = () => {
            if (!raf) raf = requestAnimationFrame(tick);
        };
        tick();
        addEventListener("scroll", on, { passive: true });
        addEventListener("resize", on);
        return () => {
            cancelAnimationFrame(raf);
            removeEventListener("scroll", on);
            removeEventListener("resize", on);
        };
    }, []);
}

/** Adds `inClass` to every [data-reveal] under root once it scrolls into view. */
export function useReveal(root: RefObject<HTMLElement | null>, inClass: string) {
    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add(inClass);
                        obs.unobserve(e.target);
                    }
                }),
            { rootMargin: "0px 0px -12% 0px" }
        );
        root.current?.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, [root, inClass]);
}

/** How many [data-station] elements under root have their top above `eye` (fraction of the viewport). */
export function useStation(root: RefObject<HTMLElement | null>, eye = 0.5) {
    const [at, setAt] = useState(0);
    useScrollFrame(() => {
        let n = 0;
        root.current?.querySelectorAll<HTMLElement>("[data-station]").forEach((el, i) => {
            if (el.getBoundingClientRect().top < innerHeight * eye) n = i + 1;
        });
        setAt(n);
    });
    return at;
}

/** Smooth-scrolls to the i-th [data-station], leaving `offset` px for the sticky bars. */
export function jumpTo(root: RefObject<HTMLElement | null>, i: number, offset = 140) {
    const el = root.current?.querySelectorAll<HTMLElement>("[data-station]")[i];
    if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - offset, behavior: "smooth" });
}
