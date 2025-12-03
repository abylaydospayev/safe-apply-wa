'use client';

import { useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

export default function Mapper() {
  const [logs, setLogs] = useState<string[]>([]);
  const [pdfDimensions, setPdfDimensions] = useState({ width: 612, height: 792 });

  const handlePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const scaleX = pdfDimensions.width / rect.width;
    const scaleY = pdfDimensions.height / rect.height;

    const finalX = Math.round(x * scaleX);
    const finalY = Math.round(pdfDimensions.height - y * scaleY);

    const codeSnippet = `draw(data.FIELD_NAME, ${finalX}, ${finalY});`;
    setLogs((prev) => [codeSnippet, ...prev]);
    if (navigator.clipboard) navigator.clipboard.writeText(codeSnippet).catch(() => {});
  };

  const onPageLoadSuccess = (page: any) => {
    setPdfDimensions({ width: page.originalWidth, height: page.originalHeight });
  };

  return (
    <div className="flex h-screen bg-gray-200 overflow-hidden">
      <div className="flex-1 overflow-auto p-8 flex justify-center">
        <Document file="/forms/i-765-flat.pdf" className="shadow-2xl border border-gray-400 bg-white">
          <div onClick={handlePageClick} className="cursor-crosshair inline-block">
            <Page
              pageNumber={1}
              onLoadSuccess={onPageLoadSuccess}
              renderTextLayer={false}
              renderAnnotationLayer={false}
              width={800}
            />
          </div>
        </Document>
      </div>

      <div className="w-96 bg-gray-900 text-green-400 p-4 font-mono text-xs overflow-y-auto border-l-4 border-blue-600">
        <h3 className="text-white font-bold text-lg mb-4 border-b border-gray-700 pb-2">📍 Coordinate Hunter</h3>
        <p className="text-gray-500 mb-4 italic">
          Click anywhere on the PDF page. The code is auto-copied to your clipboard.
        </p>
        <div className="space-y-1">
          {logs.map((log, i) => (
            <div key={i} className="hover:bg-gray-800 p-2 rounded border-l-2 border-transparent hover:border-green-500">
              <span className="text-gray-500 mr-2">[{logs.length - i}]</span>
              {log}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}