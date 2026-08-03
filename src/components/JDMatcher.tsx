import React, { useState } from 'react';
import { ResumeData, JDMatchResult } from '../types';
import {
  Briefcase, Sparkles, RefreshCw, CheckCircle2, XCircle, Plus, Wand2, Check, ArrowRight, Layers
} from 'lucide-react';

interface JDMatcherProps {
  data: ResumeData;
  onUpdateResume: (data: ResumeData) => void;
}

const SAMPLE_JDS = [
  {
    title: 'Senior Full Stack Engineer (React/Node/AWS)',
    text: `We are looking for a Senior Full Stack Engineer with 5+ years experience to architect cloud-native web applications.
Key Requirements:
- Expert proficiency in TypeScript, React, Node.js, and Express.
- Deep hands-on experience with AWS (ECS, Lambda, CloudWatch, Redis, PostgreSQL).
- Proven track record of performance optimization, microservices architecture, and API design.
- Strong focus on CI/CD pipelines, Docker containerization, and automated testing.
- Mentorship of junior engineers and cross-functional agile leadership.`
  },
  {
    title: 'Growth Marketing Manager (SaaS)',
    text: `Looking for a Growth Marketing Manager to lead customer acquisition across Google Ads, LinkedIn, Meta, and organic SEO.
Key Requirements:
- 4+ years driving B2B SaaS growth marketing campaigns.
- Mastery of Google Analytics 4, A/B testing frameworks, HubSpot, and Semrush.
- Proven experience managing $1M+ paid performance budgets with strict CAC and ROAS targets.
- Excellent copywriting and data visualization skills.`
  }
];

export const JDMatcher: React.FC<JDMatcherProps> = ({ data, onUpdateResume }) => {
  const [jobDescription, setJobDescription] = useState('');
  const [isComparing, setIsComparing] = useState(false);
  const [isTailoring, setIsTailoring] = useState(false);
  const [matchResult, setMatchResult] = useState<JDMatchResult | null>(null);

  const handleCompare = async () => {
    if (!jobDescription.trim()) return;
    setIsComparing(true);
    try {
      const res = await fetch('/api/gemini/jd-compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: data, jobDescription }),
      });
      const result = await res.json();
      if (result && result.matchScore !== undefined) {
        setMatchResult(result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsComparing(false);
    }
  };

  const handleAutoTailor = async () => {
    if (!jobDescription.trim()) return;
    setIsTailoring(true);
    try {
      const res = await fetch('/api/gemini/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: data, jobDescription }),
      });
      const tailoredData = await res.json();
      if (tailoredData && tailoredData.personalInfo) {
        onUpdateResume(tailoredData);
        // Re-run comparison after tailoring
        handleCompare();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTailoring(false);
    }
  };

  const addMissingSkill = (skill: string) => {
    if (!data.skills.technical.includes(skill)) {
      onUpdateResume({
        ...data,
        skills: {
          ...data.skills,
          technical: [...data.skills.technical, skill],
        },
      });
    }
  };

  const applyBulletRewrite = (original: string, suggested: string) => {
    const updatedExp = data.workExperience.map((exp) => {
      const idx = exp.highlights.findIndex((h) => h.includes(original.slice(0, 20)) || original.includes(h.slice(0, 20)));
      if (idx !== -1) {
        const newHighlights = [...exp.highlights];
        newHighlights[idx] = suggested;
        return { ...exp, highlights: newHighlights };
      }
      return exp;
    });
    onUpdateResume({ ...data, workExperience: updatedExp });
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-white/10 pb-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-400" /> Target Job Description Matcher
            </h3>
            <p className="text-xs text-slate-400">Paste the target job posting below to evaluate match score and get AI tailoring recommendations.</p>
          </div>

          <div className="flex gap-2">
            {SAMPLE_JDS.map((sample, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setJobDescription(sample.text)}
                className="text-[11px] font-semibold text-indigo-300 bg-indigo-500/20 hover:bg-indigo-500/30 px-2.5 py-1 rounded-xl transition-colors border border-indigo-500/30"
              >
                + Sample #{idx + 1}
              </button>
            ))}
          </div>
        </div>

        <textarea
          rows={5}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste Job Description (JD) text here..."
          className="w-full px-3 py-2 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
        />

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            onClick={handleCompare}
            disabled={isComparing || !jobDescription.trim()}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {isComparing ? 'Comparing with Gemini...' : 'Analyze JD Fit & Skill Gap'}
          </button>

          {matchResult && (
            <button
              onClick={handleAutoTailor}
              disabled={isTailoring}
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-lg shadow-emerald-600/20 transition-all"
            >
              <Wand2 className="w-4 h-4" />
              {isTailoring ? 'Auto-Tailoring Resume...' : 'Auto-Tailor Resume to JD'}
            </button>
          )}
        </div>
      </div>

      {/* RESULTS DISPLAY */}
      {matchResult && (
        <div className="space-y-6">
          {/* Match Score Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">JD Match Assessment</span>
              <h3 className="text-xl font-bold">{matchResult.experienceLevelMatch || 'Role Qualification Summary'}</h3>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">{matchResult.summary}</p>
            </div>

            <div className="text-center bg-indigo-900/40 p-4 rounded-2xl border border-indigo-400/30 backdrop-blur-md">
              <div className="text-4xl font-extrabold text-white">{matchResult.matchScore}%</div>
              <span className="text-xs font-semibold text-indigo-300">Match Accuracy</span>
            </div>
          </div>

          {/* Skill Gap Analysis Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Hard Skills Gap */}
            <div className="bg-slate-900/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-xl space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between">
                <span>Technical Skills Analysis</span>
                <span className="text-indigo-400 font-semibold">{matchResult.matchingHardSkills?.length || 0} matched</span>
              </h4>

              <div>
                <span className="text-[11px] font-bold text-emerald-400 block mb-1.5">✅ Matched Technical Skills</span>
                <div className="flex flex-wrap gap-1.5">
                  {(matchResult.matchingHardSkills || []).map((skill, idx) => (
                    <span key={idx} className="bg-emerald-500/20 text-emerald-200 text-xs px-2.5 py-1 rounded-lg border border-emerald-500/30 font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {matchResult.missingHardSkills && matchResult.missingHardSkills.length > 0 && (
                <div className="pt-2 border-t border-white/10">
                  <span className="text-[11px] font-bold text-rose-400 block mb-1.5">⚠️ Missing / Weak Technical Skills</span>
                  <div className="flex flex-wrap gap-1.5">
                    {matchResult.missingHardSkills.map((skill, idx) => (
                      <button
                        key={idx}
                        onClick={() => addMissingSkill(skill)}
                        className="inline-flex items-center gap-1 bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs px-2.5 py-1 rounded-lg border border-rose-500/30 font-medium transition-colors"
                        title="Click to add to your technical skills list"
                      >
                        {skill} <Plus className="w-3 h-3 text-rose-300" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Soft Skills & Actionable Tips */}
            <div className="bg-slate-900/50 backdrop-blur-md p-5 rounded-2xl border border-white/10 shadow-xl space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Actionable Tailoring Tips</h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {(matchResult.actionableTips || []).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Keyword Frequency Comparison Table */}
          {matchResult.keywordFrequency && matchResult.keywordFrequency.length > 0 && (
            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-xl space-y-3">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Keyword Frequency & Density</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-800/60 text-slate-300 border-b border-white/10">
                    <tr>
                      <th className="p-2.5 font-bold">Keyword / Competency</th>
                      <th className="p-2.5 font-bold">In Target JD</th>
                      <th className="p-2.5 font-bold">In Your Resume</th>
                      <th className="p-2.5 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {matchResult.keywordFrequency.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-800/40">
                        <td className="p-2.5 font-semibold text-white">{item.keyword}</td>
                        <td className="p-2.5 text-slate-300">{item.countInJD} times</td>
                        <td className="p-2.5 text-slate-300">{item.countInResume} times</td>
                        <td className="p-2.5">
                          {item.countInResume > 0 ? (
                            <span className="inline-flex items-center gap-1 text-emerald-300 font-semibold bg-emerald-500/20 px-2 py-0.5 rounded-lg border border-emerald-500/30">
                              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Matched
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-rose-300 font-semibold bg-rose-500/20 px-2 py-0.5 rounded-lg border border-rose-500/30">
                              <XCircle className="w-3 h-3 text-rose-400" /> Missing
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Targeted Bullet Rewrite Recommendations */}
          {matchResult.bulletRewriteSuggestions && matchResult.bulletRewriteSuggestions.length > 0 && (
            <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-5 shadow-xl space-y-4">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                Targeted Bullet Point Rewrites
              </h4>
              <div className="space-y-3">
                {matchResult.bulletRewriteSuggestions.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-white/10 bg-slate-800/40 space-y-2">
                    <div className="text-xs text-slate-400 line-through">
                      <span className="font-bold text-slate-300">Original: </span>"{item.original}"
                    </div>
                    <div className="text-xs font-semibold text-indigo-200 bg-indigo-500/20 p-2.5 rounded-xl border border-indigo-500/30">
                      <span className="font-bold text-indigo-300">Tailored Rewrite: </span>"{item.suggested}"
                    </div>
                    <div className="flex justify-between items-center text-[11px] text-slate-400">
                      <span>💡 Reason: {item.reason}</span>
                      <button
                        type="button"
                        onClick={() => applyBulletRewrite(item.original, item.suggested)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-indigo-300 hover:text-indigo-200 bg-indigo-600/30 px-3 py-1 rounded-lg border border-indigo-500/40"
                      >
                        <Check className="w-3 h-3" /> Apply Rewrite
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
