"use client";

// Pieces of the travel-journal look shared across pages: the train window,
// rubber stamps, and the split-flap departures board.

import { useRef, type PointerEvent as RPointerEvent } from "react";
import type { ReportTable } from "@/data/reports/types";
import { cx, vars } from "@/components/ui";
import j from "./journal.module.css";

// sky, far hills, near hills, ground: a day passing from sunrise to dusk
export const SCENES = [
    ["#fbe7cf", "#f3c99b", "#e0a26a", "#b9773f"],
    ["#d6ecea", "#a9d3cb", "#6fb0a4", "#2f7d72"],
    ["#dde6f6", "#b3c6e8", "#7f9ccf", "#4d68a3"],
    ["#e6efd6", "#bfd6a0", "#8db36a", "#557d3a"],
    ["#f9dfd3", "#f0b8a2", "#d98466", "#a8533a"],
    ["#f6d9c2", "#eab07e", "#c97a4a", "#8a4a2a"],
    ["#e4dcef", "#bfb0dc", "#8d7cbd", "#5a4b8e"],
];
const INKS = ["#0f7c74", "#e8553d", "#3b5bdb", "#b07a10", "#8a4fbf", "#2f7d4f", "#c2410c"];
const SHAPES = [j.round, j.rect, j.oct, j.oval];
const TILT = [-14, 9, -6, 12, -10, 7, -4];

/**
 * A train window. Scenery slides with page scroll (needs `--x` = scrollY set on an
 * ancestor) and leans with the cursor.
 */
export function Window({ scene, className }: { scene: string[]; className?: string }) {
    const lean = (e: RPointerEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", (((e.clientX - r.left) / r.width - 0.5) * 2).toFixed(3));
    };
    return (
        <div
            className={cx(j.window, className)}
            style={vars({ "--sky": scene[0], "--far": scene[1], "--mid": scene[2], "--near": scene[3] })}
            onPointerMove={lean}
            onPointerLeave={(e) => e.currentTarget.style.setProperty("--mx", "0")}
            aria-hidden
        >
            <span className={j.sun} />
            <span className={cx(j.layer, j.far)} />
            <span className={cx(j.layer, j.mid)} />
            <span className={cx(j.layer, j.near)} />
            <span className={j.poles} />
        </div>
    );
}

/** A rubber stamp that thunks down when `on`, and can be dragged around afterwards. */
export function Stamp({ on, idx, top, mid, bot, className }: { on: boolean; idx: number; top: string; mid: string; bot: string; className?: string }) {
    const drag = useRef<{ x: number; y: number; dx: number; dy: number } | null>(null);
    const pos = useRef({ dx: 0, dy: 0 });
    const down = (e: RPointerEvent<HTMLButtonElement>) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = { x: e.clientX, y: e.clientY, ...pos.current };
        e.currentTarget.classList.add(j.lifted);
    };
    const move = (e: RPointerEvent<HTMLButtonElement>) => {
        const d = drag.current;
        if (!d) return;
        pos.current = { dx: d.dx + e.clientX - d.x, dy: d.dy + e.clientY - d.y };
        e.currentTarget.style.setProperty("--dx", `${pos.current.dx}px`);
        e.currentTarget.style.setProperty("--dy", `${pos.current.dy}px`);
    };
    const up = (e: RPointerEvent<HTMLButtonElement>) => {
        drag.current = null;
        e.currentTarget.classList.remove(j.lifted);
    };
    return (
        <button
            type="button"
            className={cx(j.stamp, SHAPES[idx % SHAPES.length], on && j.stamped, className)}
            style={vars({ "--ink": INKS[idx % INKS.length], "--r": `${TILT[idx % TILT.length]}deg` })}
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            aria-label={`${mid} stamp (drag to move)`}
            tabIndex={-1}
        >
            <span className={j.stampTop}>{top}</span>
            <span className={j.stampMid}>{mid}</span>
            <span className={j.stampBot}>{bot}</span>
        </button>
    );
}

const FLAP = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
const FREQ: Record<string, string> = { Daily: "every day", Weekly: "weekly", Monthly: "monthly" };

/** Split-flap letters that roll into place once an ancestor gets the journal `.in` class. */
export function Flap({ text, delay = 0 }: { text: string; delay?: number }) {
    return (
        <span className={j.flapWord} aria-label={text}>
            {[...text.toUpperCase()].map((ch, i) => (
                <span key={i} className={j.flap} style={vars({ "--d": delay + i * 45 })} aria-hidden>
                    <span className={j.flapRoll}>
                        {[FLAP[(i * 7 + 3) % FLAP.length], FLAP[(i * 11 + 5) % FLAP.length], ch].map((x, k) => (
                            <span key={k}>{x}</span>
                        ))}
                    </span>
                </span>
            ))}
        </span>
    );
}

/** A tech-stack table as a departures board. Expects rows of [tool, where, frequency]. */
export function Board({ table, className }: { table: ReportTable; className?: string }) {
    return (
        <div className={cx(j.board, className)} data-reveal role="table" aria-label="Tech stack">
            <div className={j.boardRow} role="row">
                <span className={j.boardHead} role="columnheader">Departures</span>
                <span className={j.boardHead} role="columnheader">Platform</span>
                <span className={j.boardHead} role="columnheader">Frequency</span>
            </div>
            {table.rows.map((r, ri) => (
                <div key={r[0]} className={j.boardRow} role="row">
                    <span role="cell">
                        <Flap text={r[0]} delay={ri * 160} />
                    </span>
                    <span className={j.plat} role="cell">{r[1]}</span>
                    <span className={j.freq} role="cell">{FREQ[r[2]] ?? r[2]}</span>
                </div>
            ))}
        </div>
    );
}
