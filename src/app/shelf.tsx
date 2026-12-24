// The home page's shelf: one passport per term. Hover (or focus) a passport and its cover swings open
// to show the inside page; a written term has its visa stamp there. Clicking goes straight to the report.

import Link from "next/link";
import { terms, termStatus, PLACEHOLDER, type Term } from "@/data/terms";
import { BadgeContent } from "@/components/badge";
import { cx, vars } from "@/components/ui";
import styles from "./shelf.module.css";

const COVERS: Record<Term["state"], string> = { Done: "#1d3a5f", Current: "#0f7c74", Future: "#8a8f8c" };
const INKS = ["#e8553d", "#1d3a5f", "#0f7c74", "#7a4fa0", "#b07a10"];
const TILT = [-12, 8, -6, 10, -9];

function Cover({ t }: { t: Term }) {
    return (
        <span className={styles.cover} aria-hidden>
            <span className={styles.coverFront}>
                <svg viewBox="0 0 60 60" className={styles.crest}>
                    <circle cx="30" cy="30" r="26" />
                    <path d="M4 30 H56 M30 4 C18 18 18 42 30 56 M30 4 C42 18 42 42 30 56" />
                </svg>
                <span className={styles.coverTitle}>Passport</span>
                <span className={styles.coverCode}>{t.code}</span>
                <span className={styles.coverRange}>{t.range}</span>
            </span>
            <span className={styles.coverBack} />
        </span>
    );
}

export function Shelf() {
    return (
        <ul className={styles.shelf}>
            {terms.map((t, i) => {
                const { published, label } = termStatus(t);
                return (
                    <li key={t.slug} className={styles.slot}>
                        <Link
                            href={`/reports/${t.slug}`}
                            className={cx(styles.book, !published && styles.blank)}
                            style={vars({ "--i": i, "--cover": COVERS[t.state], "--visa": INKS[i % INKS.length], "--r": `${TILT[i % TILT.length]}deg` })}
                            aria-label={`${t.code}, ${t.company}${published ? ": read the report" : `, ${label.toLowerCase()}`}`}
                        >
                            <span className={styles.inside}>
                                <span className={styles.insideTop}>
                                    <span className={cx(styles.badge, t.badge.kind === "text" && styles.badgeText)}>
                                        <BadgeContent badge={t.badge} alt="" size={44} />
                                    </span>
                                    <span className={styles.meta}>
                                        {t.code}
                                        <br />
                                        {t.range}
                                    </span>
                                </span>
                                <span className={styles.co}>{t.company}</span>
                                {published ? (
                                    <>
                                        {t.role && <span className={styles.role}>{t.role}</span>}
                                        <span className={styles.visa} aria-hidden>
                                            <span>{t.range}</span>
                                            <b>{t.company}</b>
                                            <span>{t.code} · admitted</span>
                                        </span>
                                        <span className={styles.open}>Read report →</span>
                                    </>
                                ) : (
                                    <>
                                        <span className={styles.empty}>{PLACEHOLDER}</span>
                                        <span className={cx(styles.status, t.state === "Current" && styles.now)}>{label}</span>
                                    </>
                                )}
                            </span>
                            <Cover t={t} />
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}
