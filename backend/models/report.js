const { ObjectId } = require("mongodb");

function serialize(doc) {
  if (!doc) return doc;
  return {
    ...doc,
    _id: doc._id.toString(),
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : null,
  };
}

async function createReport(db, data) {
  const doc = {
    reportText: data.reportText || "",
    patientAge: data.patientAge ?? null,
    summary: data.summary || [],
    keyFindings: data.keyFindings || [],
    meaning: data.meaning || "",
    nextSteps: data.nextSteps || [],
    riskLevel: data.riskLevel || "",
    createdAt: new Date(),
  };
  const result = await db.collection("reports").insertOne(doc);
  return serialize({ ...doc, _id: result.insertedId });
}

async function getAllReports(db, limit = 20) {
  const docs = await db
    .collection("reports")
    .find()
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();
  return docs.map(serialize);
}

async function getReportById(db, reportId) {
  const doc = await db
    .collection("reports")
    .findOne({ _id: new ObjectId(reportId) });
  return serialize(doc);
}

async function deleteReport(db, reportId) {
  const result = await db
    .collection("reports")
    .deleteOne({ _id: new ObjectId(reportId) });
  return result.deletedCount === 1;
}

module.exports = { createReport, getAllReports, getReportById, deleteReport };
