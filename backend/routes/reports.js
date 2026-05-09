const express = require("express");
const multer = require("multer");

const { analyzeReport } = require("../services/geminiService");
const { extractTextFromPdf } = require("../services/pdfService");
const {
  createReport,
  getAllReports,
  getReportById,
  deleteReport,
} = require("../models/report");

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

router.post("/analyze-report", upload.single("file"), async (req, res) => {
  let reportText = "";
  let patientAge = null;

  if (req.file) {
    const filename = (req.file.originalname || "").toLowerCase();
    if (filename.endsWith(".pdf")) {
      reportText = await extractTextFromPdf(req.file.buffer);
    } else {
      reportText = req.file.buffer.toString("utf-8");
    }
  }

  if (!reportText.trim() && req.body && typeof req.body.text === "string") {
    reportText = req.body.text.trim();
  }

  if (req.body && req.body.patientAge) {
    patientAge = req.body.patientAge;
  }

  if (!reportText) {
    return res
      .status(400)
      .json({ error: "No report text provided. Upload a PDF or enter text." });
  }

  let analysis;
  try {
    analysis = await analyzeReport(reportText, patientAge);
  } catch (e) {
    return res.status(500).json({ error: `AI analysis failed: ${e.message}` });
  }

  const saved = await createReport(req.db, {
    reportText,
    patientAge,
    ...analysis,
  });

  res.status(201).json(saved);
});

router.get("/reports", async (req, res) => {
  const reports = await getAllReports(req.db);
  res.json(reports);
});

router.get("/reports/:id", async (req, res) => {
  try {
    const report = await getReportById(req.db, req.params.id);
    if (!report) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.json(report);
  } catch {
    res.status(404).json({ error: "Report not found" });
  }
});

router.delete("/reports/:id", async (req, res) => {
  try {
    const ok = await deleteReport(req.db, req.params.id);
    if (!ok) {
      return res.status(404).json({ error: "Report not found" });
    }
    res.status(204).end();
  } catch {
    res.status(404).json({ error: "Report not found" });
  }
});

module.exports = router;
