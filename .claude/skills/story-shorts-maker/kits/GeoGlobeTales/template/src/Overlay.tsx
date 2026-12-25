import React from "react";
import { loadFont } from "@remotion/google-fonts/Rubik";
import lines from "./captions.json";
import { lin, useT } from "./Map";

export const { fontFamily } = loadFont("normal", { weights: ["500", "700"], subsets: ["latin"] });
const LINES = lines as [string, number, number][];
/** spoken -> shown */
const SHOW: Record<string, string> = { "In eighteen ninety,": "In 1890,", "two hundred and eighty miles": "280 miles", "only twenty miles": "only 20 miles", "about forty miles": "about 40 miles", "three hundred and fifty feet": "350 feet", "in World War One.": "in World War I." };
/** words shown in yellow */
const KEY = /^(Namibia|this|finger|280|20|Germany|1890|Atlantic|Indian|Ocean|shortcut|Zambezi|River|deal|Britain|Zanzibar|island|river|Perfect|40|Victoria|Falls|350|stayed|elephants|Leo|von|Caprivi|waterfall)$/;
/** One short phrase at a time: small, white, key word yellow, no outline, soft shadow, quick fade. */
export const Captions: React.FC = () => {
  const t = useT(), l = LINES.find(([, a, b]) => t >= a && t < b);
  if (!l) return null;
  return (
    <div style={{ position: "absolute", left: 90, right: 90, top: 1352, textAlign: "center", fontFamily, fontWeight: 500, fontSize: 58, lineHeight: 1.15, color: "#fff", opacity: lin(t, l[1], l[1] + 0.12), textShadow: "0 3px 4px rgba(0,0,0,.85), 0 0 10px rgba(0,0,0,.7), 0 0 26px rgba(0,0,0,.7)" }}>
      {(SHOW[l[0]] ?? l[0]).split(" ").map((w, i) => <span key={i} style={{ color: KEY.test(w.replace(/[^\w]/g, "")) ? "#ffd84a" : "#fff" }}>{w} </span>)}
    </div>
  );
};
/** Label on the map (SVG text, white with a soft dark halo). */
export const Tag: React.FC<{ x: number; y: number; size?: number; r?: number; color?: string; on?: number; sub?: string; children: string }> = ({ x, y, size = 46, r = 0, color = "#fff", on = 1, sub, children }) => (on <= 0 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={on} textAnchor="middle" style={{ fontFamily, fontWeight: 700, paintOrder: "stroke fill" }} stroke="rgba(6,20,32,.75)" strokeWidth={size * 0.18} strokeLinejoin="round">
    <text fontSize={size} fill={color}>{children}</text>{sub && <text fontSize={size * 0.62} y={size * 0.78} fill="#fff">{sub}</text>}
  </g>
));
