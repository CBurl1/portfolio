import React, { useState } from "react";

function SentinelGallery({ heading, intro, screens, imagePath, label }) {
  const [active, setActive] = useState(0);
  const screen = screens[active];
  const image = `${imagePath}/${screen.file}`;

  return (
    <section className="sentinel-gallery" aria-label={label}>
      <div className="sentinel-gallery__intro">
        <h2>{heading}</h2>
        <p>{intro}</p>
      </div>
      <div className="sentinel-gallery__content">
        <a className={`sentinel-gallery__preview${screen.portrait ? " sentinel-gallery__preview--portrait" : ""}`} href={image} target="_blank" rel="noopener noreferrer" aria-label={`Open full ${screen.title} screenshot`}>
          <img src={image} alt={`${screen.title}: ${screen.detail}`} width={screen.width} height={screen.height} loading="lazy" />
          <span>Open full image ↗</span>
        </a>
        <div className="sentinel-gallery__details">
          <div className="sentinel-gallery__controls" role="group" aria-label={`Choose a ${label.toLowerCase()} screenshot`}>
            {screens.map((item, index) => (
              <button
                type="button"
                key={item.file}
                className={index === active ? "is-active" : ""}
                onClick={() => setActive(index)}
                aria-pressed={index === active}
              >
                {item.title}
              </button>
            ))}
          </div>
          <p className="sentinel-gallery__caption" aria-live="polite">{screen.detail}</p>
        </div>
      </div>
    </section>
  );
}

export default SentinelGallery;
