import React, { useRef, useState } from "react";
import { FiMaximize2 } from "react-icons/fi";

export default function Preview({ src, title, alt, width, height, className, eager }) {
  const ref = useRef(null);
  const [zoom, setZoom] = useState(false);
  function enlarge(event) {
    const dialog = ref.current;
    if (!dialog.showModal || event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const start = event.currentTarget.getBoundingClientRect();
    dialog.showModal();
    const end = dialog.getBoundingClientRect();
    if (dialog.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      dialog.animate([
        { transformOrigin: "top left", transform: `translate(${start.left-end.left}px,${start.top-end.top}px) scale(${start.width/end.width},${start.height/end.height})` },
        { transformOrigin: "top left", transform: "none" },
      ], { duration: 210, easing: "ease-out" });
    }
  }
  return <>
    <a className={className} href={src} onClick={enlarge} aria-label={`Open full ${title} screenshot`} aria-haspopup="dialog">
      <img src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} />
      <span><FiMaximize2 aria-hidden="true"/> Enlarge</span>
    </a>
    <dialog className="viewer" ref={ref} aria-label={title} closedby="any" onClose={() => setZoom(false)}>
      <form method="dialog"><a href={src} target="_blank" rel="noreferrer">Original ↗</a>
        <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? "Fit image" : "Zoom in"}</button>
        <button>Close</button></form>
      <div className={zoom ? "viewport zoom" : "viewport"}><img src={src} width={width} height={height} alt={alt} loading="lazy" /></div>
    </dialog>
  </>;
}
