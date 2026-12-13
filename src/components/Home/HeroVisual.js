import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiRefreshCcw, FiFileText, FiClipboard } from "react-icons/fi";

const demos = [
  {
    name: "M2 InstaCount", path: "/project#project-m2",
    title: "Count a delivery", icon: <span className="barcode" />,
    steps: [
      ["Packing tape · Bin A4", "Expected 3 rolls. Scan the two that arrived.", "Scan a roll"],
      ["1 of 3 counted", "One roll left in the box.", "Scan next roll"],
      ["2 of 3 counted", "The box is empty. Compare the count with the order.", "Finish count"],
      ["1 roll short", "Flagged for review. The order lists 3 rolls and you counted 2."],
    ],
  },
  {
    name: "AutoSortPro", path: "/project#project-autosortpro",
    title: "Sort a scanned receipt", icon: <FiFileText />,
    steps: [
      ["Scan_0042.pdf", "A scanned receipt from Pine Supply for $48.20.", "Read text with OCR"],
      ["Pine Supply · $48.20", "April 12, 2026 · Suggested category: Receipts", "File receipt"],
      ["2026-04-12_Pine-Supply.pdf", "Saved in Receipts. Search for Pine Supply to find it again."],
    ],
  },
  {
    name: "Sentinel ERP", path: "/project/sentinel-quote-builder",
    title: "Send a job to the crew", icon: <FiClipboard />,
    steps: [
      ["Quote #104 · $1,800", "Insulate 800 sq ft of attic space at 12 Maple Lane.", "Accept quote"],
      ["Job #104 created", "The office keeps a copy of the agreed price and scope.", "View installer ticket"],
      ["12 Maple Lane", "Attic · 800 sq ft of insulation. The crew sees the work details without the price."],
    ],
  },
];

export default function HeroVisual() {
  const [selected, select] = useState(0);
  const [step, advance] = useState(0);
  const demo = demos[selected];
  const [label, detail, action] = demo.steps[step];
  return <section className="workbench" aria-label="Interactive project examples">
    <h2>Built and shipped</h2>
    <div className="switcher" role="group" aria-label="Choose a project">
      {demos.map((item, i) => <button key={item.name} aria-pressed={i === selected}
        onClick={() => { if (i !== selected) { select(i); advance(0); } }}>{item.name}</button>)}
    </div>
    <div className="sample">
      <div className="sample-head">Demo with sample data <button aria-label="Reset demo" onClick={() => advance(0)}><FiRefreshCcw aria-hidden="true"/> Reset</button></div>
      <div aria-live="polite" aria-atomic="true">
        <div className="sample-content" key={demo.name + step}>
          <h3>{demo.title}</h3>
          <div className="sample-item"><span aria-hidden="true">{demo.icon}</span>{label}</div>
          <p>{detail}</p>
        </div>
      </div>
      <button className="run" onClick={() => advance(action ? step + 1 : 0)}>{action || "Try again"} <span aria-hidden="true">→</span></button>
    </div>
    <Link to={demo.path}>View {demo.name} project →</Link>
  </section>;
}
