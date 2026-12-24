// Home, and the reports index (/reports redirects here): a short intro and one passport per work term,
// laid out to fit a single screen.

import { terms, termStatus } from "@/data/terms";
import { ViewTransition } from "@/components/journal/vt";
import { Shelf } from "./shelf";
import s from "./page.module.css";

export default function Home() {
    const written = terms.filter((t) => termStatus(t).published).length;
    return (
        <ViewTransition enter="page-turn" exit="page-turn" default="none">
            <main className={s.page}>
                <header className={s.head}>
                    <div>
                        <p className={s.kicker}>University of Guelph · Software Engineering Co-op</p>
                        <h1>
                            Co-op work term <em>reports</em>
                        </h1>
                    </div>
                    <div className={s.side}>
                        <dl className={s.data}>
                            <div>
                                <dt>Holder</dt>
                                <dd>Zahra Hussain</dd>
                            </div>
                            <div>
                                <dt>Work terms</dt>
                                <dd>{terms.length} planned</dd>
                            </div>
                            <div>
                                <dt>Reports</dt>
                                <dd>{written} written</dd>
                            </div>
                        </dl>
                        <p className={s.how}>One passport per work term. Hover to open one, click to read its report.</p>
                    </div>
                </header>
                <div className={s.shelf}>
                    <Shelf />
                </div>
            </main>
        </ViewTransition>
    );
}
