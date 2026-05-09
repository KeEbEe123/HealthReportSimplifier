const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const PROMPT_TEMPLATE = `You are an AI medical assistant designed to simplify complex medical reports into clear, patient-friendly explanations.

INPUT:
- Raw medical report text
- Patient age (optional): {age}

MEDICAL REPORT:
"""
{report_text}
"""

OUTPUT REQUIREMENTS:

1. SIMPLE SUMMARY:
- Explain in very simple language
- Avoid jargon or explain it
- 5-8 bullet points

2. KEY FINDINGS:
- Highlight abnormal values
- Label each finding with one of: Normal, Slightly High, Slightly Low, Concerning

3. WHAT IT MEANS:
- Explain health impact clearly

4. NEXT STEPS:
- Actionable suggestions

5. RISK LEVEL:
- Low / Moderate / High

6. ADD DISCLAIMER:
"This is not a medical diagnosis. Consult a doctor."

RETURN STRICT JSON (no markdown, no code fences, just raw JSON):
{
  "summary": ["bullet point 1", "bullet point 2", ...],
  "key_findings": [
    {"name": "finding name", "status": "Normal|Slightly High|Slightly Low|Concerning", "value": "actual value"},
    ...
  ],
  "meaning": "paragraph explaining health impact",
  "next_steps": ["step 1", "step 2", ...],
  "risk_level": "Low|Moderate|High"
}
`;

async function analyzeReport(reportText, patientAge) {
  const ageStr = patientAge ? String(patientAge) : "Not provided";
  const prompt = PROMPT_TEMPLATE
    .replace("{age}", ageStr)
    .replace("{report_text}", reportText);

  const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
  const result = await model.generateContent(prompt);

  let raw = result.response.text().trim();
  raw = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");

  const parsed = JSON.parse(raw);

  return {
    summary: parsed.summary || [],
    keyFindings: (parsed.key_findings || []).map((f) => ({
      name: f.name || "",
      status: f.status || "Normal",
      value: f.value || "",
    })),
    meaning: parsed.meaning || "",
    nextSteps: parsed.next_steps || [],
    riskLevel: parsed.risk_level || "Low",
  };
}

module.exports = { analyzeReport };
