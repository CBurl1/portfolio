import React, { useRef, useState } from "react";
import { FiMaximize2 } from "react-icons/fi";

export default function Preview({ src, title, alt, width, height, className, eager }) {
  const ref = useRef(null);
  const opener = useRef(null);
  const closeButton = useRef(null);
  const [zoom, setZoom] = useState(false);

  function enlarge(event) {
    const dialog = ref.current;
    if (!dialog?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setZoom(false);
    const start = event.currentTarget.getBoundingClientRect();
    try {
      dialog.showModal();
    } catch {
      return; // Let the browser follow the original image link.
    }
    event.preventDefault();
    closeButton.current.focus({ preventScroll: true });
    if (dialog.animate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const end = dialog.getBoundingClientRect();
      dialog.animate([
        { transformOrigin: "top left", transform: `translate(${start.left-end.left}px,${start.top-end.top}px) scale(${start.width/end.width},${start.height/end.height})` },
        { transformOrigin: "top left", transform: "none" },
      ], { duration: 210, easing: "ease-out" });
    }
  }

  function restoreFocus() {
    // Native dialogs usually restore focus before the queued close event.
    // Don't steal focus if the visitor has already moved to another control.
    if (document.activeElement === document.body) {
      opener.current?.focus({ preventScroll: true });
    }
  }

  return <>
    <a ref={opener} className={className} href={src} onClick={enlarge} aria-label={`Open full ${title} screenshot`}>
      <img src={src} alt={alt} width={width} height={height} loading={eager ? "eager" : "lazy"} />
      <span><FiMaximize2 aria-hidden="true"/> Enlarge</span>
    </a>
    <dialog className="viewer" ref={ref} aria-label={title} closedby="any" onClose={restoreFocus}>
      <form method="dialog">
        <a href={src} target="_blank" rel="noreferrer" aria-label="Original image in a new tab">Original ↗</a>
        <button type="button" onClick={() => setZoom(!zoom)}>{zoom ? "Fit image" : "Zoom in"}</button>
        <button ref={closeButton} type="submit">Close</button>
      </form>
      <div className={zoom ? "viewport zoom" : "viewport"} tabIndex={0} role="region" aria-label="Scrollable screenshot">
        <img src={src} width={width} height={height} alt={alt} loading="lazy" />
      </div>
    </dialog>
  </>;
}
