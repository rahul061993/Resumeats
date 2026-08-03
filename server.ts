import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is missing. Please set it in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 1. ATS Checker Endpoint
app.post('/api/gemini/ats-check', async (req, res) => {
  try {
    const { resumeData } = req.body;
    if (!resumeData) {
      return res.status(400).json({ error: 'resumeData is required' });
    }

    const ai = getGeminiClient();

    const prompt = `
You are an expert ATS (Applicant Tracking System) Auditor and Senior Technical Recruiter.
Analyze the following resume JSON for ATS compliance, readability, impact metrics, action verb density, formatting hygiene, and keyword effectiveness.

Resume Data:
${JSON.stringify(resumeData, null, 2)}

Evaluate thoroughly and return a valid JSON object matching this schema:
{
  "overallScore": number (0-100 score),
  "scores": {
    "formatting": number (0-100),
    "keywords": number (0-100),
    "actionVerbs": number (0-100),
    "metrics": number (0-100),
    "completeness": number (0-100),
    "readability": number (0-100)
  },
  "passedChecks": [
    { "title": string, "detail": string }
  ],
  "warnings": [
    { "title": string, "detail": string, "recommendation": string }
  ],
  "criticalIssues": [
    { "title": string, "detail": string, "recommendation": string }
  ],
  "keyMetricsCount": number (count of bullet points containing numbers/percentages/$),
  "actionVerbsCount": number (count of strong action verbs used),
  "suggestedActionVerbs": array of strings (strong action verbs to add e.g. Engineered, Spearheaded, Optimized),
  "topFoundKeywords": array of strings (top professional keywords present),
  "missingCommonKeywords": array of strings (important industry keywords that should be added),
  "summaryFeedback": string (executive summary of ATS readiness)
}
Return ONLY valid JSON.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const resultText = response.text || '{}';
    const jsonResult = JSON.parse(resultText);
    res.json(jsonResult);
  } catch (err: any) {
    console.error('ATS Check Error:', err);
    res.status(500).json({ error: err.message || 'Failed to analyze resume for ATS' });
  }
});

// 2. Job Description Match Endpoint
app.post('/api/gemini/jd-compare', async (req, res) => {
  try {
    const { resumeData, jobDescription } = req.body;
    if (!resumeData || !jobDescription) {
      return res.status(400).json({ error: 'Both resumeData and jobDescription are required' });
    }

    const ai = getGeminiClient();

    const prompt = `
You are an AI Recruiter comparing a Resume with a Job Description (JD).
Compare the candidate's resume content against the requirements in the job description.

Job Description:
${jobDescription}

Candidate Resume:
${JSON.stringify(resumeData, null, 2)}

Provide a comprehensive match evaluation returning a JSON object matching this schema:
{
  "matchScore": number (0 to 100 overall match percentage),
  "summary": string (concise 2-3 sentence overview of fit),
  "matchingHardSkills": array of strings (technical/hard skills present in both),
  "missingHardSkills": array of strings (hard skills required by JD but missing or weak in resume),
  "matchingSoftSkills": array of strings (soft skills present in both),
  "missingSoftSkills": array of strings (soft skills requested in JD missing in resume),
  "experienceLevelMatch": string (e.g., "Strong Match - Candidate meets 5+ years requirement"),
  "bulletRewriteSuggestions": [
    {
      "original": string (original bullet point from candidate resume),
      "suggested": string (tailored rewrite incorporating JD keywords and metrics),
      "reason": string (why this change helps pass JD screening)
    }
  ],
  "keywordFrequency": [
    {
      "keyword": string,
      "countInJD": number,
      "countInResume": number,
      "importance": "high" | "medium" | "low"
    }
  ],
  "actionableTips": array of strings (5 actionable steps to boost match score)
}
Return ONLY valid JSON.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const resultText = response.text || '{}';
    const jsonResult = JSON.parse(resultText);
    res.json(jsonResult);
  } catch (err: any) {
    console.error('JD Match Error:', err);
    res.status(500).json({ error: err.message || 'Failed to compare resume with Job Description' });
  }
});

// 3. Improve Bullet Point Endpoint
app.post('/api/gemini/improve-bullet', async (req, res) => {
  try {
    const { bullet, jobTitle, jobDescription } = req.body;
    if (!bullet) {
      return res.status(400).json({ error: 'bullet is required' });
    }

    const ai = getGeminiClient();

    const prompt = `
You are an elite Resume Writer.
Rewrite the following work experience bullet point into 3 high-impact variations using the STAR / XYZ formula (Accomplished [X] as measured by [Y], by doing [Z]).
Use strong action verbs and include realistic quantitative metric placeholders (e.g., "by 35%", "$120K", "10k users") if exact numbers are missing.

Job Context: ${jobTitle || 'Professional'}
${jobDescription ? `Target Job Description: ${jobDescription}` : ''}

Original Bullet:
"${bullet}"

Return a JSON array of 3 variations:
[
  {
    "style": "Metrics-Driven" | "Leadership & Scope" | "Technical & Tooling",
    "text": string,
    "highlightedChanges": string (explanation of improvements made)
  }
]
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const resultText = response.text || '[]';
    res.json(JSON.parse(resultText));
  } catch (err: any) {
    console.error('Improve Bullet Error:', err);
    res.status(500).json({ error: err.message || 'Failed to enhance bullet' });
  }
});

// 4. Generate Professional Summary Endpoint
app.post('/api/gemini/generate-summary', async (req, res) => {
  try {
    const { resumeData, targetRole } = req.body;
    if (!resumeData) {
      return res.status(400).json({ error: 'resumeData is required' });
    }

    const ai = getGeminiClient();

    const prompt = `
Generate 3 distinct, compelling Professional Summaries (30-50 words each) for this candidate resume.
Target Role: ${targetRole || resumeData.personalInfo?.jobTitle || 'Professional'}

Candidate Experience Summary:
Name: ${resumeData.personalInfo?.fullName}
Title: ${resumeData.personalInfo?.jobTitle}
Top Skills: ${(resumeData.skills?.technical || []).join(', ')}
Experience Highlights: ${resumeData.workExperience?.map((e: any) => `${e.position} at ${e.company}`).join('; ')}

Return JSON:
[
  {
    "type": "Executive & Leadership",
    "summary": string
  },
  {
    "type": "Results & Quantified Focus",
    "summary": string
  },
  {
    "type": "Skills & Technical Expertise",
    "summary": string
  }
]
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const resultText = response.text || '[]';
    res.json(JSON.parse(resultText));
  } catch (err: any) {
    console.error('Summary Error:', err);
    res.status(500).json({ error: err.message || 'Failed to generate summary' });
  }
});

// 5. Tailor Resume to JD Endpoint
app.post('/api/gemini/tailor-resume', async (req, res) => {
  try {
    const { resumeData, jobDescription } = req.body;
    if (!resumeData || !jobDescription) {
      return res.status(400).json({ error: 'Both resumeData and jobDescription are required' });
    }

    const ai = getGeminiClient();

    const prompt = `
You are a career strategist. Tailor this entire resume to maximize ATS match score for the following Job Description.
Update bullets to include key JD terms, re-order/highlight relevant skills, and refine the professional summary.

Job Description:
${jobDescription}

Current Resume Data:
${JSON.stringify(resumeData, null, 2)}

Return the complete updated resume JSON in the exact structure as the input resumeData schema.
Return ONLY valid JSON matching the original schema.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const resultText = response.text || '{}';
    res.json(JSON.parse(resultText));
  } catch (err: any) {
    console.error('Tailor Resume Error:', err);
    res.status(500).json({ error: err.message || 'Failed to tailor resume' });
  }
});

// Vite middleware in dev mode / static in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening at http://0.0.0.0:${PORT}`);
  });
}

startServer();
