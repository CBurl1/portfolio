import React, { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import Button from "react-bootstrap/Button";
import { AiOutlineDownload } from "react-icons/ai";
import { FiExternalLink, FiFileText } from "react-icons/fi";
import ResumeText from "./ResumeText";
import PageHeader from "../PageHeader";
import pdf from "../../Assets/Collin_Burleigh_Software_Engineer_Resume.pdf";

const ResumePreview = lazy(() => import("./ResumePreview").catch(() => ({
  default: () => <p className="resume-frame__message">Preview unavailable. Use the download button above.</p>,
})));

function ResumeNew() {
  const frameRef = useRef(null);
  const [pageWidth, setPageWidth] = useState(612);
  const [wide, setWide] = useState(() => window.matchMedia("(min-width: 768px)").matches);
  const [readText, setReadText] = useState(false);
  const showPreview = wide && !readText;

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(media.matches);
    update();
    if (media.addEventListener) {
      media.addEventListener("change", update);
      return () => media.removeEventListener("change", update);
    }
    media.addListener(update);
    return () => media.removeListener(update);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return undefined;

    const updateWidth = () => {
      const style = window.getComputedStyle(frame);
      const available = frame.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      setPageWidth(Math.max(1, available));
    };

    updateWidth();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(frame);
      return () => observer.disconnect();
    }
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, [showPreview]);

  const pageScale = Math.min(1.55, pageWidth / 612);

  return (
    <Container fluid className="resume-section">
      <Container>
        <PageHeader title="Résumé" />

        <div className="resume-toolbar">
          <div className="resume-toolbar__file">
            <FiFileText aria-hidden="true" />
            <div><strong>Software engineer résumé</strong><span>One-page PDF</span></div>
          </div>
          <div className="resume-actions">
            {wide && (
              <Button className="btn-ghost" variant="outline-primary" onClick={() => setReadText(!readText)}>
                {readText ? "Show PDF preview" : "Read as text"}
              </Button>
            )}
            <Button variant="primary" href={pdf} download="Collin_Burleigh_Software_Engineer_Resume.pdf">
              <AiOutlineDownload aria-hidden="true" /> Download PDF
            </Button>
            <Button variant="outline-primary" className="btn-ghost" href={pdf} target="_blank" rel="noreferrer">
              <FiExternalLink aria-hidden="true" /> Open in new tab
            </Button>
          </div>
        </div>

        {showPreview ? (
          <>
            <div className="resume-preview-head"><h2>Preview</h2><span>US Letter · One page</span></div>
            <div className="resume-frame" ref={frameRef}>
              <Suspense fallback={<p className="resume-frame__message">Loading preview…</p>}>
                <ResumePreview file={pdf} scale={pageScale} />
              </Suspense>
            </div>
          </>
        ) : (
          <ResumeText />
        )}
      </Container>
    </Container>
  );
}

export default ResumeNew;
