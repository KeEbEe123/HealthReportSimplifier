const pdfParse = require("pdf-parse");

// Heuristic: if pdf-parse returns less than this many non-whitespace chars,
// the PDF is likely scanned/image-based and we should fall back to OCR.
const OCR_FALLBACK_MIN_CHARS = 50;

async function extractTextFromPdf(buffer) {
  const data = await pdfParse(buffer);
  const text = data.text || "";

  if (text.replace(/\s+/g, "").length >= OCR_FALLBACK_MIN_CHARS) {
    return text;
  }

  // Scanned PDF path: render each page to a PNG and run Tesseract OCR.
  // Loaded lazily so the OCR deps (and the ~tens-of-MB language model) only
  // initialize when actually needed.
  try {
    return await ocrPdf(buffer);
  } catch (err) {
    console.error("OCR fallback failed:", err.message);
    // Return whatever pdf-parse gave us so the caller's existing empty-text
    // handling still kicks in instead of throwing a 500.
    return text;
  }
}

async function ocrPdf(buffer) {
  // pdf-to-img is ESM-only; use dynamic import from this CommonJS module.
  const { pdf } = await import("pdf-to-img");
  const { createWorker } = require("tesseract.js");

  // scale=2 roughly doubles DPI vs default — meaningfully better OCR accuracy
  // on typical lab reports without exploding memory.
  const document = await pdf(buffer, { scale: 2 });

  const worker = await createWorker("eng");
  try {
    const pageTexts = [];
    let pageNum = 0;
    for await (const image of document) {
      pageNum += 1;
      const { data } = await worker.recognize(image);
      pageTexts.push(data.text);
      console.log(`OCR: processed page ${pageNum}`);
    }
    return pageTexts.join("\n\n");
  } finally {
    await worker.terminate();
  }
}

module.exports = { extractTextFromPdf };
