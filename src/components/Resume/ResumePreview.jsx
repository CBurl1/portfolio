import { Document, Page, pdfjs } from "react-pdf";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

export default function ResumePreview({ file, scale }) {
  const unavailable = <p className="resume-frame__message">Preview unavailable. Use the download button above.</p>;
  return (
    <Document
      file={file}
      className="d-flex justify-content-center"
      loading={<p className="resume-frame__message">Loading preview…</p>}
      error={unavailable}
    >
      <Page pageNumber={1} scale={scale} error={unavailable} />
    </Document>
  );
}
