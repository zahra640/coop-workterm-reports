"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import Link from "next/link";
import { Caveat } from "next/font/google";
import { termStatus, PLACEHOLDER, type Term } from "@/data/terms";
import { getReport } from "@/data/reports";
import type { Goal } from "@/data/reports/types";
import { BadgeContent } from "@/components/badge";
import styles from "./report.module.css";

// Handwriting for the scrapbook notes and labels.
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand" });

const cx = (...c: (string | false | null | undefined)[]) =>
    c.filter(Boolean).join(" ");

// Custom properties (--r, --c, --i) drive each sticker's tilt, colour and stagger.
const vars = (v: Record<string, string | number>) => v as CSSProperties;

// Section numbers and anchor ids come from array order, so a report's content
// file never has to keep its own numbering in sync.
const pad = (i: number) => String(i + 1).padStart(2, "0");
const anchorId = (i: number) => `s${pad(i)}`;

// Sticky-note colours and tilts, cycled by index.
const COLORS = ["#fff3a8", "#ffd6e0", "#c9f2e3", "#d9e4ff", "#ffe0c2"];
const TILTS = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2];
const color = (i: number) => COLORS[i % COLORS.length];
const tilt = (i: number) => TILTS[i % TILTS.length];

// A tech-stack "Depth" cell becomes stars on its sticker.
const STARS: Record<string, number> = { Daily: 3, Weekly: 2, Monthly: 1 };

/** The goal dialog's blocks, minus any the content file left empty. */
const goalBlocks = (g: Goal) =>
    (
        [
            ["Goal", g.goal],
            ["Action plan", g.actions],
            ["Measure of success", g.measure],
            ["Reflection", g.reflection],
        ] as const
    ).filter(([, text]) => text.trim());

type Sparkle = { id: number; x: number; y: number; dx: number; dy: number; c: string };

export default function ReportView({ term }: { term: Term }) {
    const [openGoal, setOpenGoal] = useState<number | null>(null);
    const [sparkles, setSparkles] = useState<Sparkle[]>([]);
    const pageRef = useRef<HTMLElement>(null);
    const barRef = useRef<HTMLDivElement>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const sparkleId = useRef(0);

    const content = getReport(term.slug);
    const goals: Goal[] = content?.sections.flatMap((s) => s.goals ?? []) ?? [];

    // Things spring into place as they scroll into view.
    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add(styles.in);
                        obs.unobserve(e.target);
                    }
                }),
            { rootMargin: "0px 0px -10% 0px" }
        );
        pageRef.current?.querySelectorAll("[data-reveal]").forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, [content]);

    // The washi-tape progress bar along the top.
    useEffect(() => {
        let frame = 0;
        const update = () => {
            frame = 0;
            const max = document.documentElement.scrollHeight - window.innerHeight;
            barRef.current?.style.setProperty(
                "transform",
                `scaleX(${max > 0 ? window.scrollY / max : 0})`
            );
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };
        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
        };
    }, [content]);

    // The dialog node is reused when stepping between goals, so it keeps the
    // previous goal's scroll position — send it back to the top on every change.
    useEffect(() => {
        dialogRef.current?.scrollTo({ top: 0 });
    }, [openGoal]);

    // Escape closes the dialog
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenGoal(null);
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, []);

    // A little burst of sparkles wherever you click.
    const burst = (e: MouseEvent) => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const batch = Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
            const d = 40 + Math.random() * 30;
            return {
                id: sparkleId.current++,
                x: e.clientX,
                y: e.clientY,
                dx: Math.cos(a) * d,
                dy: Math.sin(a) * d,
                c: color(i),
            };
        });
        setSparkles((prev) => [...prev, ...batch]);
        const ids = new Set(batch.map((b) => b.id));
        setTimeout(() => setSparkles((prev) => prev.filter((p) => !ids.has(p.id))), 800);
    };

    const badge = (
        <div className={cx(styles.badge, term.badge.kind === "logo" && styles.hasLogo)}>
            <BadgeContent badge={term.badge} alt={`${term.company} logo`} size={64} />
        </div>
    );

    // A term that exists but has no written report yet
    if (!termStatus(term).published || !content) {
        return (
            <main className={cx(styles.page, hand.variable)}>
                <div className={styles.wrap}>
                    <Link href="/reports" className={styles.back}>
                        ← back to reports
                    </Link>
                    <div className={styles.upcoming} style={vars({ "--c": color(0) })}>
                        <span className={styles.pin} aria-hidden />
                        {badge}
                        <div className={styles.upStatus}>{termStatus(term).label}</div>
                        <h1 className={styles.upTitle}>{term.company}</h1>
                        <p className={styles.upMeta}>
                            {term.code} · {term.range}
                        </p>
                        <p className={styles.upEmpty}>{PLACEHOLDER}</p>
                    </div>
                </div>
            </main>
        );
    }

    const activeGoal = openGoal !== null ? goals[openGoal] : null;
    const step = (d: number) =>
        setOpenGoal((cur) =>
            cur === null ? null : (cur + d + goals.length) % goals.length
        );
    // Index of each goal within the flat list, so the dialog opens the right one.
    let goalCursor = 0;

    return (
        <main className={cx(styles.page, hand.variable)} ref={pageRef} onClick={burst}>
            <div className={styles.progress} aria-hidden>
                <div ref={barRef} />
            </div>

            <div className={styles.wrap}>
                <Link href="/reports" className={styles.back}>
                    ← back to reports
                </Link>

                <header className={styles.hero}>
                    <div className={styles.heroStickers}>
                        {badge}
                        <div className={styles.sticker}>{content.eyebrow}</div>
                    </div>
                    <h1 className={styles.title}>
                        {content.title}
                        <svg
                            className={styles.squiggle}
                            viewBox="0 0 300 20"
                            preserveAspectRatio="none"
                            aria-hidden
                        >
                            <path d="M2 12 Q 20 2, 38 12 T 75 12 T 112 12 T 150 12 T 187 12 T 225 12 T 262 12 T 298 12" />
                        </svg>
                    </h1>
                    <div className={styles.tags}>
                        {content.facts.map((f, i) => (
                            <div
                                key={f.label}
                                className={styles.tag}
                                style={vars({ "--i": i, "--r": `${tilt(i)}deg`, "--c": color(i) })}
                            >
                                <span>{f.label}</span>
                                {f.value}
                            </div>
                        ))}
                    </div>
                    <div className={styles.hint}>
                        {term.range} · scroll down!
                        <span aria-hidden>↓</span>
                    </div>
                </header>

                {content.sections.map((sec, i) => (
                    <section
                        key={anchorId(i)}
                        id={anchorId(i)}
                        className={styles.card}
                        data-reveal
                        style={vars({ "--r": `${tilt(i) * 0.4}deg` })}
                    >
                        <span className={styles.tape} aria-hidden />
                        <div className={styles.secHead}>
                            <span className={styles.circle}>{pad(i)}</span>
                            <h2 className={styles.secTitle}>
                                <span>{sec.title}</span>
                            </h2>
                        </div>

                        {sec.paragraphs
                            .filter((p) => p.trim())
                            .map((p) => (
                                <p key={p.slice(0, 40)} className={styles.para}>
                                    {p}
                                </p>
                            ))}

                        {sec.callouts && (
                            <div className={styles.callouts}>
                                {sec.callouts.map((c, ci) => (
                                    <div
                                        key={c.label}
                                        className={styles.callout}
                                        style={vars({ "--c": color(ci) })}
                                    >
                                        <span>{c.label}</span>
                                        <strong>{c.value}</strong>
                                        <p>{c.detail}</p>
                                    </div>
                                ))}
                            </div>
                        )}

                        {sec.goals && (
                            <>
                                <div className={styles.scribble}>psst, tap a note to open it ↷</div>
                                <div className={styles.notes}>
                                    {sec.goals.map((goal) => {
                                        const idx = goalCursor++;
                                        return (
                                            <button
                                                key={goal.title || idx}
                                                type="button"
                                                className={styles.note}
                                                data-reveal
                                                style={vars({
                                                    "--i": idx,
                                                    "--r": `${tilt(idx)}deg`,
                                                    "--c": color(idx),
                                                })}
                                                onClick={() => setOpenGoal(idx)}
                                            >
                                                <span className={styles.pin} aria-hidden />
                                                <span className={styles.noteNum}>goal #{idx + 1}</span>
                                                <span className={styles.noteTitle}>
                                                    {goal.title || "coming soon!"}
                                                </span>
                                                {goal.teaser && (
                                                    <span className={styles.noteTeaser}>{goal.teaser}</span>
                                                )}
                                                <span className={cx(styles.stamp, styles[goal.met])}>
                                                    {goal.status}
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </>
                        )}

                        {sec.table && (
                            <div className={styles.stickers}>
                                {sec.table.rows.map((row, ri) => {
                                    const last = row[row.length - 1];
                                    const stars = STARS[last];
                                    return (
                                        <div
                                            key={row[0]}
                                            className={styles.roundSticker}
                                            data-reveal
                                            style={vars({
                                                "--i": ri,
                                                "--r": `${tilt(ri) * 3}deg`,
                                                "--c": color(ri),
                                            })}
                                            title={row
                                                .slice(1)
                                                .map((cell, ci) => `${sec.table!.columns[ci + 1]}: ${cell}`)
                                                .join("\n")}
                                        >
                                            <strong>{row[0]}</strong>
                                            {stars !== undefined && (
                                                <span className={styles.stars}>
                                                    {"★".repeat(stars).padEnd(3, "☆")}
                                                </span>
                                            )}
                                            <span className={styles.freq}>{last}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </section>
                ))}

                <div className={styles.end} data-reveal>
                    thanks for reading! ♡
                </div>
            </div>

            {/* goal dialog: the sticky note, up close */}
            <div
                className={cx(styles.backdrop, activeGoal && styles.open)}
                onClick={(e) => e.target === e.currentTarget && setOpenGoal(null)}
            >
                {activeGoal && openGoal !== null && (
                    <div
                        key={openGoal}
                        ref={dialogRef}
                        className={styles.dialog}
                        role="dialog"
                        aria-modal="true"
                        aria-label={activeGoal.title}
                        style={vars({ "--c": color(openGoal), "--r": `${tilt(openGoal) * 0.5}deg` })}
                    >
                        <span className={styles.pin} aria-hidden />
                        <div className={styles.dgTop}>
                            <span className={styles.noteNum}>
                                goal #{openGoal + 1} of {goals.length}
                            </span>
                            <button
                                type="button"
                                className={styles.dgClose}
                                onClick={() => setOpenGoal(null)}
                                aria-label="Close"
                            >
                                ✕
                            </button>
                        </div>
                        <h3>{activeGoal.title || "coming soon!"}</h3>
                        <span className={cx(styles.stamp, styles[activeGoal.met])}>
                            {activeGoal.status}
                        </span>
                        {goalBlocks(activeGoal).map(([label, text]) => (
                            <div key={label} className={styles.dgBlock}>
                                <div className={styles.blockLabel}>{label}</div>
                                <p>{text}</p>
                            </div>
                        ))}
                        {!goalBlocks(activeGoal).length && (
                            <p className={styles.dgEmpty}>still writing this one ✎</p>
                        )}
                        <div className={styles.dgNav}>
                            <button type="button" className={styles.dgBtn} onClick={() => step(-1)}>
                                ← previous
                            </button>
                            <button type="button" className={styles.dgBtn} onClick={() => step(1)}>
                                next →
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {sparkles.map((p) => (
                <span
                    key={p.id}
                    className={styles.sparkle}
                    aria-hidden
                    style={vars({
                        left: `${p.x}px`,
                        top: `${p.y}px`,
                        "--dx": `${p.dx}px`,
                        "--dy": `${p.dy}px`,
                        "--c": p.c,
                    })}
                >
                    ✦
                </span>
            ))}
        </main>
    );
}
