"use client";

// Pieces of the report journal shared by every reading layout (pages, chapter scroll, long scroll).

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import type { Term } from "@/data/terms";
import type { ReportContent } from "@/data/reports";
import type { Goal, ReportSection } from "@/data/reports/types";
import { cx, vars } from "@/components/ui";
import { Board } from "@/components/journal/parts";
import s from "./report.module.css";

export const minutes = (sec: ReportSection) => Math.max(1, Math.round(sec.paragraphs.join(" ").split(/\s+/).length / 230));
export const splitTitle = (t: string) => (t.includes(" @ ") ? t.split(" @ ") : [t, ""]);
export const BOARD: Record<string, string> = { Done: "#1d3a5f", Current: "#0f7c74", Future: "#5f6663" };
export const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** The boarding pass's detail blocks, minus any the content file left empty. */
export const goalBlocks = (g: Goal) =>
    (
        [
            ["Goal", g.goal],
            ["Action plan", g.actions],
            ["Measure of success", g.measure],
            ["Reflection", g.reflection],
        ] as const
    ).filter(([, text]) => text.trim());

/** One unbreakable piece of a section's text flow (paragraphs can be split between pages). */
export type Flow = { k: "p"; text: string; drop?: boolean; cont?: boolean } | { k: "callouts" } | { k: "board" };

export function flowOf(sec: ReportSection): Flow[] {
    const f: Flow[] = sec.paragraphs.filter((p) => p.trim()).map((text, i) => ({ k: "p", text, drop: i === 0 }));
    if (sec.callouts) f.push({ k: "callouts" });
    if (sec.table) f.push({ k: "board" });
    return f;
}

/** One page at a time on narrow screens. */
const NARROW = "(max-width: 860px)";
export function useNarrow() {
    return useSyncExternalStore(
        (cb) => {
            const m = matchMedia(NARROW);
            m.addEventListener("change", cb);
            return () => m.removeEventListener("change", cb);
        },
        () => matchMedia(NARROW).matches,
        () => false,
    );
}

export function FlowBlock({ b, sec }: { b: Flow; sec: ReportSection }) {
    if (b.k === "p") return <p className={cx(s.text, b.drop && s.dropcap, b.cont && s.cont)}>{b.text}</p>;
    if (b.k === "callouts")
        return (
            <div className={s.callouts}>
                {sec.callouts?.map((c, ci) => (
                    <div key={c.label} className={s.callout} style={vars({ "--r": `${[-1.5, 1, -0.5][ci % 3]}deg` })}>
                        <small>{c.label}</small>
                        <strong>{c.value}</strong>
                        <span>{c.detail}</span>
                    </div>
                ))}
            </div>
        );
    return sec.table ? <Board table={sec.table} className={s.board} /> : null;
}

export function DataPage({ term, content }: { term: Term; content: ReportContent }) {
    return (
        <div className={s.dataPage}>
            <p className={s.dpHead}>
                <span>Co-op passport</span>
                <span>{term.code.toUpperCase()}</span>
            </p>
            <div className={s.dpBody}>
                <div className={s.photo} aria-hidden>
                    <svg viewBox="0 0 60 72">
                        <circle cx="30" cy="26" r="13" />
                        <path d="M6 72 C8 52 18 46 30 46 C42 46 52 52 54 72 Z" />
                    </svg>
                </div>
                <dl>
                    {content.facts.map((f) => (
                        <div key={f.label}>
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </div>
    );
}

export function TitlePage({ term, content, howTo }: { term: Term; content: ReportContent; howTo: string }) {
    const [lead, tail] = splitTitle(content.title);
    const secs = content.sections;
    return (
        <div className={s.titlePage}>
            <p className={s.kicker}>
                {content.eyebrow} · {term.range}
            </p>
            <h1>
                {lead}
                {tail && <em> at {tail}</em>}
            </h1>
            <svg className={s.routeOrn} viewBox="0 0 220 30" aria-hidden>
                <path d="M6 22 C50 2 80 28 120 14 S190 4 214 12" />
                <circle cx="6" cy="22" r="5" />
                <circle cx="214" cy="12" r="5" />
            </svg>
            <p className={s.imprint}>
                {secs.length} stops · {secs.reduce((m, x) => m + minutes(x), 0)} min read
            </p>
            <p className={s.howTo}>{howTo}</p>
            <Link href="/" className={s.shelf}>
                ← all reports
            </Link>
        </div>
    );
}

/** The boarding pass itself. Tearing the stub folds away the teaser so the details can take its place. */
export function PassCard({ g, gi, count, torn, onTear }: { g: Goal; gi: number; count: number; torn: boolean; onTear: () => void }) {
    return (
        <article className={cx(s.pass, torn && s.passTorn, g.met !== "met" && s.passWip)}>
            <div className={s.passMain}>
                <div className={s.passTop}>
                    <span>Boarding pass</span>
                    <span>
                        Goal {gi + 1} / {count}
                    </span>
                </div>
                <h3>{g.title}</h3>
                <div className={s.passFold}>
                    <div>
                        <p className={s.lede}>{g.teaser}</p>
                        <div className={s.passMeta}>
                            <span>
                                <small>From</small>student
                            </span>
                            <span>
                                <small>To</small>developer
                            </span>
                            <span>
                                <small>Status</small>
                                <b>{g.status}</b>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <button type="button" className={s.stub} onClick={onTear} disabled={torn} aria-expanded={torn}>
                <span className={s.scissors} aria-hidden>
                    ✂
                </span>
                <span>tear to read</span>
                <span className={s.barcode} aria-hidden />
            </button>
        </article>
    );
}

export function Blocks({ items, offset = 0 }: { items: readonly (readonly [string, string])[]; offset?: number }) {
    return items.map(([label, text], bi) => (
        <div key={label} className={s.block} style={vars({ "--i": bi + offset })}>
            <h4>{label}</h4>
            <p>{text}</p>
        </div>
    ));
}

export function GoalNav({ gi, count, toGoal }: { gi: number; count: number; toGoal: (i: number) => void }) {
    return (
        <div className={s.goalNav}>
            <button type="button" onClick={() => toGoal(gi - 1)} disabled={gi === 0} aria-label="Previous goal">
                ‹
            </button>
            {Array.from({ length: count }, (_, i) => (
                <button key={i} type="button" className={cx(s.dot, i === gi && s.dotOn)} onClick={() => toGoal(i)} aria-label={`Goal ${i + 1}`} aria-current={i === gi ? "true" : undefined}>
                    {i + 1}
                </button>
            ))}
            <button type="button" onClick={() => toGoal(gi + 1)} disabled={gi === count - 1} aria-label="Next goal">
                ›
            </button>
        </div>
    );
}

/** The train line along the top: one station per section, the train sits at the last one reached. */
export function JourneyBar({ code, secs, at, seen, onStop, className }: { code: string; secs: ReportSection[]; at: number; seen: number; onStop: (i: number) => void; className?: string }) {
    const n = secs.length;
    return (
        <nav className={cx(s.journey, className)} aria-label="Sections">
            <div className={s.jInner} style={vars({ "--p": at === 0 ? 0 : (at - 1) / Math.max(1, n - 1) })}>
                <span className={s.jFrom}>{code}</span>
                <div className={s.jTrack}>
                    <span className={s.jLine} />
                    <span className={s.jTrain} aria-hidden>
                        <svg viewBox="0 0 24 24">
                            <rect x="5" y="3" width="14" height="15" rx="4" />
                            <rect x="8" y="6" width="8" height="5" rx="1.2" />
                            <path d="M8 21 L10 18 M16 21 L14 18" />
                        </svg>
                    </span>
                    {secs.map((sec, i) => (
                        <button
                            key={sec.title}
                            type="button"
                            className={cx(s.jStop, i < at && s.jDone, i === at - 1 && s.jHere)}
                            onClick={() => onStop(i)}
                            aria-label={`Go to ${sec.title}`}
                            aria-current={i === at - 1 ? "location" : undefined}
                        >
                            <span className={s.jDot} />
                            <span className={s.jLabel}>{sec.title}</span>
                        </button>
                    ))}
                </div>
                <span className={s.jCount}>
                    <b>{Math.max(seen, at)}</b>/{n} stamps
                </span>
            </div>
        </nav>
    );
}

/** The front cover. It swings open around the spine (the parent sets the opening class); its back is the data page. */
/** The front cover. Its back face is the left page underneath (`back`), so the swing lands on it. */
export function Cover({ term, lead, tail, back, onOpen, onDone }: { term: Term; lead: string; tail?: string; back: ReactNode; onOpen: () => void; onDone: () => void }) {
    return (
        <div
            className={s.cover}
            onClick={onOpen}
            onTransitionEnd={(e) => {
                if (e.target === e.currentTarget && e.propertyName === "transform") onDone();
            }}
        >
            <div className={s.coverFront}>
                <span className={s.crest} aria-hidden>
                    <svg viewBox="0 0 60 60">
                        <circle cx="30" cy="30" r="26" />
                        <path d="M4 30 H56 M30 4 C18 18 18 42 30 56 M30 4 C42 18 42 42 30 56" />
                    </svg>
                </span>
                <span className={s.coverWord}>Passport</span>
                <span className={s.coverTitle}>
                    {lead}
                    {tail && <em>at {tail}</em>}
                </span>
                <span className={s.coverSub}>
                    {term.code.toUpperCase()} · {term.range}
                </span>
                <button type="button" className={s.openBtn} onClick={onOpen}>
                    Open
                </button>
            </div>
            <div className={s.coverBack} aria-hidden>
                <div className={cx(s.paper, s.patterned)}>
                    <div className={s.body}>{back}</div>
                </div>
            </div>
        </div>
    );
}

/** The phase after asking to open: a closed book starts opening (or opens at once with reduced motion). */
export function nextPhase(p: "closed" | "opening" | "open") {
    return p === "closed" ? (reduced() ? "open" : "opening") : p;
}
