import { Barlow, Barlow_Condensed } from "next/font/google";

const display = Barlow_Condensed({ subsets: ["latin", "latin-ext"], weight: ["600", "700"], variable: "--on-display", display: "swap" });
const text = Barlow({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], variable: "--on-text", display: "swap" });

export default function OnNumaraLayout({ children }) {
  return <div className={`${display.variable} ${text.variable} on-numara`}>{children}</div>;
}
