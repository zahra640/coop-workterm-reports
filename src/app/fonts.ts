// Site fonts, exposed as CSS variables on <html>.
//   --f-book  Fraunces     headings
//   --f-news  Newsreader   reading text
//   --f-head  Bricolage    labels, buttons, UI
//   --f-hand  Caveat       handwriting (postcard)
//   --f-mono  JetBrains    passport code line
import { Bricolage_Grotesque, Caveat, Fraunces, JetBrains_Mono, Newsreader } from "next/font/google";

const book = Fraunces({ subsets: ["latin"], variable: "--f-book", display: "swap", style: ["normal", "italic"] });
const news = Newsreader({ subsets: ["latin"], variable: "--f-news", display: "swap", style: ["normal", "italic"] });
const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--f-head", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--f-hand", display: "swap", weight: ["500", "700"] });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--f-mono", display: "swap" });

export const fontVars = [book, news, head, hand, mono].map((f) => f.variable).join(" ");
