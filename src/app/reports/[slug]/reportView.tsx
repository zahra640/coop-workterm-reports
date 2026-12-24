"use client";

// A work-term report as a hardcover travel journal.
// - Journey bar along the top: one station per section, a train that follows your reading, and a stamp count.
// - The book starts closed; the cover swings open onto the passport data page and the title page.
// - Then the journal carries on down the page as one long open book: each section has a sticky side rail
//   (a small window, its title and stamp) beside a wide text column. Goals are boarding passes you tear open.

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { termStatus, PLACEHOLDER, type Term } from "@/data/terms";
import { getReport, type ReportContent } from "@/data/reports";
import { cx, vars } from "@/components/ui";
import { ViewTransition } from "@/components/journal/vt";
import { jumpTo, useReveal, useScrollFrame, useStation } from "@/components/journal/motion";
import { SCENES, Stamp, Window } from "@/components/journal/parts";
import j from "@/components/journal/journal.module.css";
import s from "./report.module.css";
import { BOARD, Blocks, Cover, DataPage, FlowBlock, JourneyBar, PassCard, TitlePage, flowOf, goalBlocks, minutes, nextPhase, reduced, splitTitle } from "./bookParts";

type Phase = "closed" | "opening" | "open";

/** Room left for the sticky site header and journey bar when scrolling to a section. */
const BARS = 144;

export default function ReportView({ term }: { term: Term }) {
    const content = getReport(term.slug);
    if (!termStatus(term).published || !content) return <NotWritten term={term} />;
    return <ScrollJournal term={term} content={content} />;
}

/** Keeps the cover's phase moving: opens shortly after `ready`, and lands on "open" even if transitionend never fires. */
function usePhase(ready: boolean) {
    const [phase, setPhase] = useState<Phase>("closed");
    useEffect(() => {
        if (!ready || phase !== "closed") return;
        const t = setTimeout(() => setPhase(nextPhase), reduced() ? 0 : 700);
        return () => clearTimeout(t);
    }, [ready, phase]);
    useEffect(() => {
        if (phase !== "opening") return;
        const t = setTimeout(() => setPhase("open"), 1400);
        return () => clearTimeout(t);
    }, [phase]);
    return [phase, setPhase] as const;
}

function Fin({ count, n, onAgain }: { count: number; n: number; onAgain: () => void }) {
    return (
        <div className={s.fin}>
            <span className={s.finWord}>End of this journey.</span>
            <span className={s.finCount}>
                {count}/{n} stamps collected
            </span>
            <Link href="/">See the other terms →</Link>
            <button type="button" className={s.again} onClick={onAgain}>
                ↺ back to the start
            </button>
        </div>
    );
}

/** A page. Adds the journal `.in` class shortly after it mounts (once the turn has landed) so split-flaps roll. */
function Paper({ className, children }: { className?: string; children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const t = setTimeout(() => ref.current?.classList.add(j.in), 650);
        return () => clearTimeout(t);
    }, []);
    return (
        <div ref={ref} className={className}>
            {children}
        </div>
    );
}

/** The cover opens onto the first spread, then the journal carries on down the page as one long open book. */
function ScrollJournal({ term, content }: { term: Term; content: ReportContent }) {
    const root = useRef<HTMLElement>(null);
    const [phase, setPhase] = usePhase(true);
    const [torn, setTorn] = useState<Set<number>>(new Set());
    const at = useStation(root, 0.45);
    useScrollFrame(() => root.current?.style.setProperty("--x", String(Math.round(scrollY))));
    useReveal(root, j.in);

    const secs = content.sections;
    const n = secs.length;
    const goals = secs.flatMap((x) => x.goals ?? []);
    const firstGoal = secs.map((_, i) => secs.slice(0, i).reduce((m, x) => m + (x.goals?.length ?? 0), 0));
    const [lead, tail] = splitTitle(content.title);
    const code = term.code.toUpperCase();
    const board = vars({ "--board": BOARD[term.state] });
    const openBook = () => setPhase(nextPhase);
    const toGoal = (gi: number) => document.getElementById(`goal-${gi + 1}`)?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });

    return (
        <ViewTransition enter="page-turn" exit="page-turn" default="none">
            <main className={s.scReader} ref={root}>
                <JourneyBar className={s.scJourney} code={code} secs={secs} at={at} seen={at} onStop={(i) => jumpTo(root, i, BARS)} />

                <section className={s.scHero}>
                    <div className={cx(s.book, s.scBook, phase === "closed" && s.closed, phase === "opening" && s.opening)} style={board}>
                        <div className={cx(s.half, s.halfL)}>
                            <Paper className={cx(s.paper, s.pageL, s.patterned)}>
                                <div className={s.body}>
                                    <DataPage term={term} content={content} />
                                </div>
                            </Paper>
                        </div>
                        <div className={cx(s.half, s.halfR)}>
                            <Paper className={cx(s.paper, s.pageR)}>
                                <div className={s.body}>
                                    <TitlePage term={term} content={content} howTo="Scroll down to read. The train up top jumps between stops." />
                                </div>
                            </Paper>
                        </div>
                        {phase !== "open" && <Cover term={term} lead={lead} tail={tail} back={<DataPage term={term} content={content} />} onOpen={openBook} onDone={() => setPhase("open")} />}
                    </div>
                    <button type="button" className={cx(s.scDown, phase === "open" && s.scDownOn)} onClick={() => jumpTo(root, 0, BARS)}>
                        Start reading <span aria-hidden>↓</span>
                    </button>
                </section>

                <div className={s.scLong} style={board}>
                    <div className={s.scPaper}>
                        {secs.map((sec, si) => (
                            <section key={sec.title} className={s.scRow} data-station>
                                <aside className={s.scSide}>
                                    <div className={s.scThumb}>
                                        <Window scene={SCENES[si % SCENES.length]} className={s.scWin} />
                                        <Stamp on={at > si} idx={si} top={code} mid={sec.title} bot="arrived ✓" className={s.scStamp} />
                                    </div>
                                    <p className={j.chapter}>
                                        Stop {si + 1} of {n} · {minutes(sec)} min
                                    </p>
                                    <h2>{sec.title}</h2>
                                    {sec.goals && (
                                        <ol className={cx(s.tabs, s.scTabs)} aria-label="Goals">
                                            {goals.map((x, i) => (
                                                <li key={x.title || i}>
                                                    <button type="button" onClick={() => toGoal(i)}>
                                                        <span className={s.tabNo}>{i + 1}</span>
                                                        <span className={s.tabText}>{x.title}</span>
                                                        {torn.has(i) && <span className={s.tabState}>✓</span>}
                                                    </button>
                                                </li>
                                            ))}
                                        </ol>
                                    )}
                                </aside>
                                <div className={s.scMain}>
                                    {flowOf(sec).map((b, bi) => (
                                        <FlowBlock key={bi} b={b} sec={sec} />
                                    ))}
                                    {sec.goals?.map((g, i) => {
                                        const gi = firstGoal[si] + i;
                                        const isTorn = torn.has(gi);
                                        return (
                                            <div key={g.title || i} id={`goal-${gi + 1}`} className={s.scPass}>
                                                <PassCard g={g} gi={gi} count={goals.length} torn={isTorn} onTear={() => setTorn((p) => new Set(p).add(gi))} />
                                                <div className={cx(s.scDetails, isTorn && s.scDetailsOpen)}>
                                                    <div>{isTorn && <Blocks items={goalBlocks(g)} />}</div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </section>
                        ))}
                        <div className={s.scFin}>
                            <Fin count={at} n={n} onAgain={() => scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" })} />
                        </div>
                    </div>
                </div>
            </main>
        </ViewTransition>
    );
}

/** A term with no written report yet: the same hardcover passport, opening onto blank pages. */
function NotWritten({ term }: { term: Term }) {
    const status = termStatus(term).label;
    const [phase, setPhase] = usePhase(true);
    const lead = term.role ?? "Co-op";
    const data = (
        <div className={s.dataPage}>
            <p className={s.dpHead}>
                <span>Co-op passport</span>
                <span>{term.code}</span>
            </p>
            <dl className={s.blankDl}>
                <div>
                    <dt>Employer</dt>
                    <dd>{term.company}</dd>
                </div>
                <div>
                    <dt>Dates</dt>
                    <dd>{term.range}</dd>
                </div>
                {term.role && (
                    <div>
                        <dt>Role</dt>
                        <dd>{term.role}</dd>
                    </div>
                )}
                <div>
                    <dt>Status</dt>
                    <dd>{status}</dd>
                </div>
            </dl>
        </div>
    );
    return (
        <ViewTransition enter="page-turn" exit="page-turn" default="none">
            <main className={cx(s.scReader, s.blankReader)}>
                <section className={s.scHero}>
                    <div className={cx(s.book, s.scBook, phase === "closed" && s.closed, phase === "opening" && s.opening)} style={vars({ "--board": BOARD[term.state] })}>
                        <div className={cx(s.half, s.halfL)}>
                            <Paper className={cx(s.paper, s.pageL, s.patterned)}>
                                <div className={s.body}>
                                    {data}
                                    <Stamp on={phase === "open"} idx={term.state === "Current" ? 1 : 2} top={term.code} mid={status} bot={term.range} className={s.blankStamp} />
                                </div>
                            </Paper>
                        </div>
                        <div className={cx(s.half, s.halfR)}>
                            <Paper className={cx(s.paper, s.pageR)}>
                                <div className={cx(s.body, s.titlePage)}>
                                    <Window scene={SCENES[term.state === "Current" ? 1 : 6]} className={s.blankWindow} />
                                    <p className={s.kicker}>Pages still blank</p>
                                    <h1>
                                        {term.company}
                                        <em> {term.code}</em>
                                    </h1>
                                    <p className={s.blankText}>{PLACEHOLDER}</p>
                                    <Link href="/" className={s.shelf}>
                                        ← all reports
                                    </Link>
                                </div>
                            </Paper>
                        </div>
                        {phase !== "open" && <Cover term={term} lead={lead} tail={term.company} back={data} onOpen={() => setPhase(nextPhase)} onDone={() => setPhase("open")} />}
                    </div>
                </section>
            </main>
        </ViewTransition>
    );
}
