"use client";

// Gives the sticky nav a hairline border once the page has scrolled.

import { useEffect } from "react";

export default function NavScroll() {
    useEffect(() => {
        const nav = document.querySelector(".site-nav");
        const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);
    return null;
}
