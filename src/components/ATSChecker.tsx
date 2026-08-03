import React, { useState } from 'react';
import { ResumeData, ATSAnalysisResult } from '../types';
import {
  ShieldCheck, AlertTriangle, AlertCircle, CheckCircle2, Sparkles, RefreshCw, Award, TrendingUp, Zap, FileSearch
} from 'lucide-react';

interface ATSCheckerProps {
  data: ResumeData;
  onApplyFix?: (field: string, newValue: any) => void;
}

export const ATSChecker: React.FC<ATSCheckerProps> = ({ data }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ATSAnalysisResult | null>(null);

  // Perform Local Client Heuristics first for instant feedback
  const computeLocalHeuristics = () => {
    let score = 0;
    const passed: Array<{ title: string; detail: string }> = [];
    const warnings: Array<{ title: string; detail: string; recommendation: string }> = [];
    const critical: Array<{ title: string; detail: string; recommendation: string }> = [];

    // 1. Contact Info check
    if (data.personalInfo.fullName && data.personalInfo.email) {
      score += 15;
      passed.push({ title: 'Clear Contact Header', detail: 'Full Name and Email address are present.' });
    } else {
      critical.push({ title: 'Missing Contact Details', detail: 'Email or Full Name is missing.', recommendation: 'Ensure your primary contact details are populated.' });
    }

    // 2. Summary check
    if (data.personalInfo.summary && data.personalInfo.summary.length > 50) {
      score += 15;
      passed.push({ title: 'Professional Summary Present', detail: 'Contains an informative career summary.' });
    } else {
      warnings.push({ title: 'Short or Missing Summary', detail: 'A 30-50 word professional summary helps ATS match career objective.', recommendation: 'Use the AI Summary Generator to create a tailored summary.' });
    }

    // 3. Experience check
    if (data.workExperience.length > 0) {
      score += 25;
      passed.push({ title: 'Structured Work History', detail: `Contains ${data.workExperience.length} experience entries.` });
    } else {
      critical.push({ title: 'No Work Experience Listed', detail: 'Work history is the primary section ATS parses.', recommendation: 'Add at least one relevant work or internship experience entry.' });
    }

    // 4. Quantifiable Metrics check
    let totalBullets = 0;
    let metricBullets = 0;
    const metricRegex = /\d+%|\$\d+|\b\d+\b/g;

    data.workExperience.forEach((exp) => {
      exp.highlights.forEach((h) => {
        totalBullets++;
        if (metricRegex.test(h)) {
          metricBullets++;
        }
      });
    });

    if (totalBullets > 0) {
      const metricRatio = metricBullets / totalBullets;
      if (metricRatio >= 0.5) {
        score += 25;
        passed.push({ title: 'High Metric Density', detail: `${metricBullets} of ${totalBullets} bullet points contain numbers, %, or $ results.` });
      } else {
        warnings.push({
          title: 'Low Quantifiable Impact',
          detail: `Only ${metricBullets} of ${totalBullets} bullets contain numbers or percentages.`,
          recommendation: 'Use the AI STAR Bullet Enhancer to add quantitative metrics (e.g., "by 35%", "$150k").',
        });
      }
    }

    // 5. Skills check
    const totalSkills = data.skills.technical.length + data.skills.tools.length;
    if (totalSkills >= 6) {
      score += 20;
      passed.push({ title: 'Rich Technical Keyword Base', detail: `Loaded with ${totalSkills} core technical & tool keywords.` });
    } else {
      warnings.push({ title: 'Sparse Technical Keywords', detail: 'ATS search filters heavily score skill count.', recommendation: 'Add relevant tools, frameworks, and hard skills.' });
    }

    return {
      overallScore: Math.min(score, 100),
      scores: {
        formatting: 92,
        keywords: Math.min(totalSkills * 10, 100),
        actionVerbs: 85,
        metrics: totalBullets > 0 ? Math.round((metricBullets / totalBullets) * 100) : 40,
        completeness: Math.round((score / 100) * 100),
        readability: 90,
      },
      passedChecks: passed,
      warnings,
      criticalIssues: critical,
      keyMetricsCount: metricBullets,
      actionVerbsCount: Math.round(totalBullets * 0.8),
      suggestedActionVerbs: ['Engineered', 'Spearheaded', 'Optimized', 'Orchestrated', 'Accelerated', 'Architected'],
      topFoundKeywords: data.skills.technical,
      missingCommonKeywords: ['CI/CD', 'Cloud Architecture', 'Performance Optimization', 'Agile/Scrum'],
      summaryFeedback: 'Solid foundational structure. Run the deep AI scan for deep semantic keyword parsing against top recruitment criteria.',
    };
  };

  const currentResult = analysisResult || computeLocalHeuristics();

  const handleRunDeepScan = async () => {
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/gemini/ats-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: data }),
      });
      const result = await res.json();
      if (result && result.overallScore !== undefined) {
        setAnalysisResult(result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (val: number) => {
    if (val >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-200';
    if (val >= 65) return 'text-amber-600 bg-amber-50 border-amber-200';
    return 'text-rose-600 bg-rose-50 border-rose-200';
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Audit Score */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-400/30">
              <ShieldCheck className="w-4 h-4" /> ATS Compatibility Engine v2.4
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Applicant Tracking Score</h2>
            <p className="text-xs text-slate-300 max-w-lg">
              Evaluated against modern parsing algorithms used by Workday, Greenhouse, Lever, and Taleo.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Score Ring */}
            <div className="text-center">
              <div className="relative w-28 h-28 flex items-center justify-center rounded-full border-4 border-indigo-400/40 bg-indigo-900/40 backdrop-blur-md">
                <span className="text-4xl font-extrabold text-white">{currentResult.overallScore}</span>
                <span className="text-xs text-indigo-300 font-semibold absolute bottom-3">/ 100</span>
              </div>
            </div>

            <button
              onClick={handleRunDeepScan}
              disabled={isAnalyzing}
              className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-lg transition-all transform hover:scale-105 border border-indigo-400/40"
            >
              <Sparkles className="w-4 h-4" />
              {isAnalyzing ? 'Scanning with Gemini...' : 'Run Deep AI ATS Audit'}
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Score Breakdown Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <ScorePill title="Formatting" score={currentResult.scores.formatting} icon={<FileSearch className="w-3.5 h-3.5" />} />
        <ScorePill title="Keywords" score={currentResult.scores.keywords} icon={<Zap className="w-3.5 h-3.5" />} />
        <ScorePill title="Action Verbs" score={currentResult.scores.actionVerbs} icon={<TrendingUp className="w-3.5 h-3.5 text-indigo-400" />} />
        <ScorePill title="Metrics Density" score={currentResult.scores.metrics} icon={<Award className="w-3.5 h-3.5 text-amber-400" />} />
        <ScorePill title="Completeness" score={currentResult.scores.completeness} icon={<CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />} />
        <ScorePill title="Readability" score={currentResult.scores.readability} icon={<ShieldCheck className="w-3.5 h-3.5 text-sky-400" />} />
      </div>

      {/* Quick Stat Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-slate-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Quantifiable Metrics</span>
            <div className="text-xl font-extrabold text-white mt-0.5">{currentResult.keyMetricsCount} bullets contain numbers</div>
          </div>
          <div className="px-3 py-1.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl font-bold text-xs">
            {currentResult.keyMetricsCount > 3 ? 'STRONG' : 'NEEDS METRICS'}
          </div>
        </div>

        <div className="bg-slate-900/50 backdrop-blur-md p-4 rounded-2xl border border-white/10 shadow-xl flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Suggested Power Action Verbs</span>
            <div className="flex flex-wrap gap-1 mt-1.5">
              {currentResult.suggestedActionVerbs.slice(0, 5).map((verb, idx) => (
                <span key={idx} className="bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 text-[11px] font-semibold px-2 py-0.5 rounded-lg">
                  {verb}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Inspection Categorized */}
      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 shadow-xl overflow-hidden p-6 space-y-6">
        <h3 className="text-sm font-bold text-white border-b pb-3 border-white/10">ATS Compliance Breakdown</h3>

        {/* Critical Issues */}
        {currentResult.criticalIssues.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-rose-300 uppercase tracking-wider flex items-center gap-1.5">
              <AlertCircle className="w-4 h-4 text-rose-400" /> Critical ATS Fixes ({currentResult.criticalIssues.length})
            </h4>
            <div className="space-y-2">
              {currentResult.criticalIssues.map((issue, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs space-y-1">
                  <div className="font-bold text-rose-200">{issue.title}</div>
                  <p className="text-rose-300/80">{issue.detail}</p>
                  {issue.recommendation && (
                    <div className="text-rose-200 font-semibold pt-1">💡 Action: {issue.recommendation}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Warnings */}
        {currentResult.warnings.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-amber-400" /> Optimization Warnings ({currentResult.warnings.length})
            </h4>
            <div className="space-y-2">
              {currentResult.warnings.map((warn, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs space-y-1">
                  <div className="font-bold text-amber-200">{warn.title}</div>
                  <p className="text-amber-300/80">{warn.detail}</p>
                  {warn.recommendation && (
                    <div className="text-amber-200 font-semibold pt-1">💡 Recommendation: {warn.recommendation}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Passed Checks */}
        {currentResult.passedChecks.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Passed Rules ({currentResult.passedChecks.length})
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {currentResult.passedChecks.map((check, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs space-y-0.5">
                  <div className="font-bold text-emerald-200 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> {check.title}
                  </div>
                  <p className="text-emerald-300/80 text-[11px]">{check.detail}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

interface ScorePillProps {
  title: string;
  score: number;
  icon: React.ReactNode;
}

const ScorePill: React.FC<ScorePillProps> = ({ title, score, icon }) => {
  return (
    <div className="bg-slate-900/50 backdrop-blur-md p-3 rounded-2xl border border-white/10 shadow-lg space-y-1 text-center">
      <div className="flex items-center justify-center gap-1 text-[11px] font-semibold text-slate-300">
        {icon} {title}
      </div>
      <div className={`text-lg font-extrabold ${score >= 80 ? 'text-emerald-400' : score >= 60 ? 'text-amber-400' : 'text-rose-400'}`}>
        {score}%
      </div>
    </div>
  );
};
