import React, { useState } from 'react';
import { ResumeData, WorkExperience, Education, Project, Certification } from '../types';
import {
  User, Briefcase, GraduationCap, Wrench, FolderGit2, Award, Plus, Trash2, Sparkles, Wand2, Check, RefreshCw, Layers
} from 'lucide-react';

interface ResumeFormProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
  targetRole?: string;
}

export const ResumeForm: React.FC<ResumeFormProps> = ({ data, onChange, targetRole }) => {
  const [activeTab, setActiveTab] = useState<'personal' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications'>('personal');

  // AI Summary Modal State
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [summaryOptions, setSummaryOptions] = useState<Array<{ type: string; summary: string }>>([]);
  const [showSummaryModal, setShowSummaryModal] = useState(false);

  // AI Bullet Improve Modal State
  const [improvingBulletInfo, setImprovingBulletInfo] = useState<{ expId: string; index: number; currentText: string } | null>(null);
  const [isImprovingBullet, setIsImprovingBullet] = useState(false);
  const [bulletOptions, setBulletOptions] = useState<Array<{ style: string; text: string; highlightedChanges: string }>>([]);

  // Handle Personal Info Update
  const updatePersonalInfo = (field: string, value: string) => {
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [field]: value,
      },
    });
  };

  // AI Summary Handler
  const handleGenerateSummary = async () => {
    setIsGeneratingSummary(true);
    setShowSummaryModal(true);
    setSummaryOptions([]);
    try {
      const res = await fetch('/api/gemini/generate-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ resumeData: data, targetRole }),
      });
      const result = await res.json();
      if (Array.isArray(result)) {
        setSummaryOptions(result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  // AI Bullet Improve Handler
  const handleImproveBullet = async (expId: string, index: number, bulletText: string) => {
    setImprovingBulletInfo({ expId, index, currentText: bulletText });
    setIsImprovingBullet(true);
    setBulletOptions([]);
    try {
      const exp = data.workExperience.find((e) => e.id === expId);
      const res = await fetch('/api/gemini/improve-bullet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bullet: bulletText,
          jobTitle: exp?.position || data.personalInfo.jobTitle,
        }),
      });
      const result = await res.json();
      if (Array.isArray(result)) {
        setBulletOptions(result);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsImprovingBullet(false);
    }
  };

  const applyBulletImprovement = (newText: string) => {
    if (!improvingBulletInfo) return;
    const { expId, index } = improvingBulletInfo;
    const updatedExp = data.workExperience.map((exp) => {
      if (exp.id === expId) {
        const newHighlights = [...exp.highlights];
        newHighlights[index] = newText;
        return { ...exp, highlights: newHighlights };
      }
      return exp;
    });
    onChange({ ...data, workExperience: updatedExp });
    setImprovingBulletInfo(null);
  };

  // Work Experience Handlers
  const addWorkExperience = () => {
    const newExp: WorkExperience = {
      id: `exp-${Date.now()}`,
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      highlights: [''],
    };
    onChange({
      ...data,
      workExperience: [...data.workExperience, newExp],
    });
  };

  const updateWorkExperience = (id: string, field: string, value: any) => {
    const updated = data.workExperience.map((exp) =>
      exp.id === id ? { ...exp, [field]: value } : exp
    );
    onChange({ ...data, workExperience: updated });
  };

  const removeWorkExperience = (id: string) => {
    onChange({
      ...data,
      workExperience: data.workExperience.filter((exp) => exp.id !== id),
    });
  };

  const addHighlight = (expId: string) => {
    const updated = data.workExperience.map((exp) =>
      exp.id === expId ? { ...exp, highlights: [...exp.highlights, ''] } : exp
    );
    onChange({ ...data, workExperience: updated });
  };

  const updateHighlight = (expId: string, index: number, val: string) => {
    const updated = data.workExperience.map((exp) => {
      if (exp.id === expId) {
        const newHighlights = [...exp.highlights];
        newHighlights[index] = val;
        return { ...exp, highlights: newHighlights };
      }
      return exp;
    });
    onChange({ ...data, workExperience: updated });
  };

  const removeHighlight = (expId: string, index: number) => {
    const updated = data.workExperience.map((exp) => {
      if (exp.id === expId) {
        return { ...exp, highlights: exp.highlights.filter((_, i) => i !== index) };
      }
      return exp;
    });
    onChange({ ...data, workExperience: updated });
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu: Education = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      location: '',
      startDate: '',
      endDate: '',
    };
    onChange({ ...data, education: [...data.education, newEdu] });
  };

  const updateEducation = (id: string, field: string, value: any) => {
    const updated = data.education.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    onChange({ ...data, education: updated });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...data,
      education: data.education.filter((edu) => edu.id !== id),
    });
  };

  // Skills Tag Handlers
  const handleAddSkill = (category: keyof typeof data.skills, value: string) => {
    if (!value.trim()) return;
    const current = data.skills[category] || [];
    if (!current.includes(value.trim())) {
      onChange({
        ...data,
        skills: {
          ...data.skills,
          [category]: [...current, value.trim()],
        },
      });
    }
  };

  const handleRemoveSkill = (category: keyof typeof data.skills, value: string) => {
    onChange({
      ...data,
      skills: {
        ...data.skills,
        [category]: data.skills[category].filter((s) => s !== value),
      },
    });
  };

  // Projects Handlers
  const addProject = () => {
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      name: '',
      description: '',
      highlights: [''],
      techStack: [],
    };
    onChange({ ...data, projects: [...data.projects, newProj] });
  };

  const updateProject = (id: string, field: string, value: any) => {
    const updated = data.projects.map((p) => (p.id === id ? { ...p, [field]: value } : p));
    onChange({ ...data, projects: updated });
  };

  const removeProject = (id: string) => {
    onChange({ ...data, projects: data.projects.filter((p) => p.id !== id) });
  };

  return (
    <div className="bg-slate-900/50 backdrop-blur-xl rounded-2xl shadow-2xl border border-white/10 overflow-hidden text-slate-100">
      {/* Sub Navigation Tabs */}
      <div className="flex border-b border-white/10 bg-slate-950/40 backdrop-blur-md overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveTab('personal')}
          className={`px-4 py-3 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all border-b-2 ${
            activeTab === 'personal'
              ? 'border-indigo-400 text-indigo-300 bg-white/10 backdrop-blur-md'
              : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <User className="w-4 h-4" /> Personal Contact
        </button>

        <button
          onClick={() => setActiveTab('experience')}
          className={`px-4 py-3 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all border-b-2 ${
            activeTab === 'experience'
              ? 'border-indigo-400 text-indigo-300 bg-white/10 backdrop-blur-md'
              : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Briefcase className="w-4 h-4" /> Work Experience ({data.workExperience.length})
        </button>

        <button
          onClick={() => setActiveTab('education')}
          className={`px-4 py-3 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all border-b-2 ${
            activeTab === 'education'
              ? 'border-indigo-400 text-indigo-300 bg-white/10 backdrop-blur-md'
              : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <GraduationCap className="w-4 h-4" /> Education ({data.education.length})
        </button>

        <button
          onClick={() => setActiveTab('skills')}
          className={`px-4 py-3 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all border-b-2 ${
            activeTab === 'skills'
              ? 'border-indigo-400 text-indigo-300 bg-white/10 backdrop-blur-md'
              : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <Wrench className="w-4 h-4" /> Skills ({data.skills.technical.length + data.skills.soft.length})
        </button>

        <button
          onClick={() => setActiveTab('projects')}
          className={`px-4 py-3 text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap transition-all border-b-2 ${
            activeTab === 'projects'
              ? 'border-indigo-400 text-indigo-300 bg-white/10 backdrop-blur-md'
              : 'border-transparent text-slate-400 hover:text-white hover:bg-white/5'
          }`}
        >
          <FolderGit2 className="w-4 h-4" /> Projects ({data.projects.length})
        </button>
      </div>

      <div className="p-6">
        {/* PERSONAL INFO TAB */}
        {activeTab === 'personal' && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white mb-2">Contact & Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={data.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  placeholder="e.g. Alex Mercer"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Job Title *</label>
                <input
                  type="text"
                  value={data.personalInfo.jobTitle}
                  onChange={(e) => updatePersonalInfo('jobTitle', e.target.value)}
                  placeholder="e.g. Senior Full Stack Engineer"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={data.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  placeholder="alex.mercer@email.com"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number</label>
                <input
                  type="text"
                  value={data.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  placeholder="+1 (555) 019-2831"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Location</label>
                <input
                  type="text"
                  value={data.personalInfo.location}
                  onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  placeholder="San Francisco, CA"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={data.personalInfo.linkedin}
                  onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                  placeholder="linkedin.com/in/alexmercer"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={data.personalInfo.github}
                  onChange={(e) => updatePersonalInfo('github', e.target.value)}
                  placeholder="github.com/alexmercer"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Portfolio / Website</label>
                <input
                  type="text"
                  value={data.personalInfo.website}
                  onChange={(e) => updatePersonalInfo('website', e.target.value)}
                  placeholder="alexmercer.dev"
                  className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                />
              </div>
            </div>

            {/* Professional Summary Field with AI trigger */}
            <div className="mt-4">
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-semibold text-slate-300">Professional Summary</label>
                <button
                  type="button"
                  onClick={handleGenerateSummary}
                  disabled={isGeneratingSummary}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300 bg-indigo-500/20 hover:bg-indigo-500/30 px-3 py-1 rounded-xl transition-all border border-indigo-500/30"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  {isGeneratingSummary ? 'Writing...' : 'Generate with Gemini AI'}
                </button>
              </div>
              <textarea
                rows={4}
                value={data.personalInfo.summary}
                onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                placeholder="Write a concise 3-4 sentence high-impact executive summary highlighting key achievements and skills..."
                className="w-full px-3 py-2 text-sm bg-slate-800/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 transition-all"
              />
            </div>
          </div>
        )}

        {/* WORK EXPERIENCE TAB */}
        {activeTab === 'experience' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Work Experience</h3>
                <p className="text-xs text-slate-400">Add positions in reverse chronological order</p>
              </div>
              <button
                type="button"
                onClick={addWorkExperience}
                className="inline-flex items-center gap-1 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-1.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
              >
                <Plus className="w-4 h-4" /> Add Experience
              </button>
            </div>

            {data.workExperience.length === 0 ? (
              <div className="text-center py-8 text-slate-400 text-sm">
                No work experience added yet. Click "Add Experience" to get started!
              </div>
            ) : (
              data.workExperience.map((exp, expIdx) => (
                <div key={exp.id} className="p-4 rounded-xl border border-white/10 bg-slate-800/40 backdrop-blur-md space-y-3 relative">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Position #{expIdx + 1}</span>
                    <button
                      type="button"
                      onClick={() => removeWorkExperience(exp.id)}
                      className="text-rose-400 hover:text-rose-300 p-1 transition-colors"
                      title="Remove Position"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Company / Organization *</label>
                      <input
                        type="text"
                        value={exp.company}
                        onChange={(e) => updateWorkExperience(exp.id, 'company', e.target.value)}
                        placeholder="Apex Innovations"
                        className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Job Title / Role *</label>
                      <input
                        type="text"
                        value={exp.position}
                        onChange={(e) => updateWorkExperience(exp.id, 'position', e.target.value)}
                        placeholder="Senior Software Engineer"
                        className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Location</label>
                      <input
                        type="text"
                        value={exp.location}
                        onChange={(e) => updateWorkExperience(exp.id, 'location', e.target.value)}
                        placeholder="San Francisco, CA (or Remote)"
                        className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">Start Date</label>
                        <input
                          type="text"
                          value={exp.startDate}
                          onChange={(e) => updateWorkExperience(exp.id, 'startDate', e.target.value)}
                          placeholder="2022-03"
                          className="w-full px-2 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">End Date</label>
                        <input
                          type="text"
                          disabled={exp.current}
                          value={exp.current ? 'Present' : exp.endDate}
                          onChange={(e) => updateWorkExperience(exp.id, 'endDate', e.target.value)}
                          placeholder="2024-05"
                          className="w-full px-2 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id={`current-${exp.id}`}
                      checked={exp.current}
                      onChange={(e) => updateWorkExperience(exp.id, 'current', e.target.checked)}
                      className="rounded border-white/20 bg-slate-900 text-indigo-500 focus:ring-indigo-500/50"
                    />
                    <label htmlFor={`current-${exp.id}`} className="text-xs font-medium text-slate-300">
                      I currently work here
                    </label>
                  </div>

                  {/* Bullet Points */}
                  <div className="pt-2">
                    <div className="flex justify-between items-center mb-2">
                      <label className="block text-xs font-bold text-slate-200">
                        Achievements & Bullet Points (STAR / XYZ formula)
                      </label>
                      <button
                        type="button"
                        onClick={() => addHighlight(exp.id)}
                        className="text-xs font-semibold text-indigo-300 hover:text-indigo-200"
                      >
                        + Add Bullet
                      </button>
                    </div>

                    <div className="space-y-2">
                      {exp.highlights.map((bullet, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2">
                          <span className="text-slate-500 text-xs font-bold mt-2">•</span>
                          <textarea
                            rows={2}
                            value={bullet}
                            onChange={(e) => updateHighlight(exp.id, hIdx, e.target.value)}
                            placeholder="Spearheaded microservices overhaul resulting in 35% latency reduction..."
                            className="flex-1 px-3 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleImproveBullet(exp.id, hIdx, bullet)}
                            title="Enhance with Gemini AI STAR metrics"
                            className="p-1.5 text-indigo-300 bg-indigo-500/20 hover:bg-indigo-500/30 rounded-xl border border-indigo-500/30 mt-1 transition-all"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeHighlight(exp.id, hIdx)}
                            className="p-1.5 text-slate-400 hover:text-rose-400 mt-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* EDUCATION TAB */}
        {activeTab === 'education' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Education & Qualifications</h3>
              </div>
              <button
                type="button"
                onClick={addEducation}
                className="inline-flex items-center gap-1 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-1.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
              >
                <Plus className="w-4 h-4" /> Add Education
              </button>
            </div>

            {data.education.map((edu) => (
              <div key={edu.id} className="p-4 rounded-xl border border-white/10 bg-slate-800/40 backdrop-blur-md space-y-3 relative">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-indigo-300 uppercase">Degree Record</span>
                  <button
                    type="button"
                    onClick={() => removeEducation(edu.id)}
                    className="text-rose-400 hover:text-rose-300 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Institution / University *</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, 'institution', e.target.value)}
                      placeholder="University of California, Berkeley"
                      className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Degree Type *</label>
                    <input
                      type="text"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      placeholder="Bachelor of Science"
                      className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Field of Study / Major</label>
                    <input
                      type="text"
                      value={edu.fieldOfStudy}
                      onChange={(e) => updateEducation(edu.id, 'fieldOfStudy', e.target.value)}
                      placeholder="Computer Science"
                      className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Start Date</label>
                      <input
                        type="text"
                        value={edu.startDate}
                        onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)}
                        placeholder="2018-08"
                        className="w-full px-2 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1">Graduation Date</label>
                      <input
                        type="text"
                        value={edu.endDate}
                        onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)}
                        placeholder="2022-05"
                        className="w-full px-2 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">GPA (Optional)</label>
                    <input
                      type="text"
                      value={edu.gpa || ''}
                      onChange={(e) => updateEducation(edu.id, 'gpa', e.target.value)}
                      placeholder="3.8 / 4.0"
                      className="w-full px-3 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* SKILLS TAB */}
        {activeTab === 'skills' && (
          <div className="space-y-6">
            <h3 className="text-sm font-bold text-white border-b border-white/10 pb-2">Skills & Keywords</h3>

            {/* Technical Skills */}
            <SkillInputGroup
              title="Technical & Hard Skills"
              skills={data.skills.technical}
              onAdd={(val) => handleAddSkill('technical', val)}
              onRemove={(val) => handleRemoveSkill('technical', val)}
              placeholder="e.g. TypeScript, React, PostgreSQL, Docker"
              badgeColor="bg-indigo-500/20 text-indigo-200 border-indigo-500/30"
            />

            {/* Tools & Technologies */}
            <SkillInputGroup
              title="Tools, Frameworks & Infrastructure"
              skills={data.skills.tools}
              onAdd={(val) => handleAddSkill('tools', val)}
              onRemove={(val) => handleRemoveSkill('tools', val)}
              placeholder="e.g. Git, AWS, Vite, WebSockets, Postman"
              badgeColor="bg-sky-500/20 text-sky-200 border-sky-500/30"
            />

            {/* Soft Skills */}
            <SkillInputGroup
              title="Soft Skills & Leadership"
              skills={data.skills.soft}
              onAdd={(val) => handleAddSkill('soft', val)}
              onRemove={(val) => handleRemoveSkill('soft', val)}
              placeholder="e.g. Agile Leadership, Code Review, Problem Solving"
              badgeColor="bg-emerald-500/20 text-emerald-200 border-emerald-500/30"
            />

            {/* Languages */}
            <SkillInputGroup
              title="Languages"
              skills={data.skills.languages}
              onAdd={(val) => handleAddSkill('languages', val)}
              onRemove={(val) => handleRemoveSkill('languages', val)}
              placeholder="e.g. English (Native), Spanish (Fluent)"
              badgeColor="bg-amber-500/20 text-amber-200 border-amber-500/30"
            />
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-sm font-bold text-white">Featured Projects</h3>
              <button
                type="button"
                onClick={addProject}
                className="inline-flex items-center gap-1 text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-1.5 rounded-xl transition-all shadow-lg shadow-indigo-600/20"
              >
                <Plus className="w-4 h-4" /> Add Project
              </button>
            </div>

            {data.projects.map((proj) => (
              <div key={proj.id} className="p-4 rounded-xl border border-white/10 bg-slate-800/40 backdrop-blur-md space-y-3">
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-indigo-300">Project Record</span>
                  <button type="button" onClick={() => removeProject(proj.id)} className="text-rose-400 hover:text-rose-300">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Project Name *</label>
                    <input
                      type="text"
                      value={proj.name}
                      onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                      placeholder="DevPulse Dashboard"
                      className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">Project Link / URL</label>
                    <input
                      type="text"
                      value={proj.link || ''}
                      onChange={(e) => updateProject(proj.id, 'link', e.target.value)}
                      placeholder="github.com/username/project"
                      className="w-full px-3 py-1.5 text-sm bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Short Description</label>
                  <input
                    type="text"
                    value={proj.description}
                    onChange={(e) => updateProject(proj.id, 'description', e.target.value)}
                    placeholder="Real-time infrastructure analytics engine with D3 visualizations..."
                    className="w-full px-3 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SUMMARY AI MODAL */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900/90 backdrop-blur-2xl rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center border-b pb-3 border-white/10">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-base">Gemini AI Summary Generator</h3>
              </div>
              <button onClick={() => setShowSummaryModal(false)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            {isGeneratingSummary ? (
              <div className="py-12 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
                <p className="text-sm font-semibold text-slate-300">Crafting personalized executive summaries...</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {summaryOptions.map((opt, i) => (
                  <div key={i} className="p-4 rounded-xl border border-white/10 hover:border-indigo-500/50 bg-slate-800/40 hover:bg-slate-800/70 transition-all space-y-2">
                    <span className="text-xs font-bold text-indigo-300 uppercase tracking-wider">{opt.type}</span>
                    <p className="text-xs text-slate-300 leading-relaxed">{opt.summary}</p>
                    <button
                      type="button"
                      onClick={() => {
                        updatePersonalInfo('summary', opt.summary);
                        setShowSummaryModal(false);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-300 hover:text-indigo-200"
                    >
                      <Check className="w-3.5 h-3.5" /> Use This Summary
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* BULLET IMPROVEMENT MODAL */}
      {improvingBulletInfo && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900/90 backdrop-blur-2xl rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-white/10 space-y-4">
            <div className="flex justify-between items-center border-b pb-3 border-white/10">
              <div className="flex items-center gap-2">
                <Wand2 className="w-5 h-5 text-indigo-400" />
                <h3 className="font-bold text-white text-base">STAR Formula AI Bullet Enhancer</h3>
              </div>
              <button onClick={() => setImprovingBulletInfo(null)} className="text-slate-400 hover:text-white">
                ✕
              </button>
            </div>

            <div className="bg-slate-800/60 p-3 rounded-xl text-xs text-slate-300 border border-white/10">
              <span className="font-bold text-white">Original: </span>"{improvingBulletInfo.currentText}"
            </div>

            {isImprovingBullet ? (
              <div className="py-10 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-indigo-400 animate-spin mx-auto" />
                <p className="text-sm font-semibold text-slate-300">Engineering quantitative STAR bullet points...</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                {bulletOptions.map((opt, i) => (
                  <div key={i} className="p-4 rounded-xl border border-white/10 hover:border-indigo-500/50 bg-slate-800/40 hover:bg-slate-800/70 transition-all space-y-2">
                    <div className="flex justify-between">
                      <span className="text-xs font-bold text-indigo-300">{opt.style}</span>
                    </div>
                    <p className="text-xs font-medium text-slate-100">{opt.text}</p>
                    {opt.highlightedChanges && (
                      <p className="text-[11px] text-slate-400 italic">💡 {opt.highlightedChanges}</p>
                    )}
                    <button
                      type="button"
                      onClick={() => applyBulletImprovement(opt.text)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-indigo-300 hover:text-indigo-200 pt-1"
                    >
                      <Check className="w-3.5 h-3.5" /> Apply This Bullet
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// Subcomponent for Skill tag inputs
interface SkillInputGroupProps {
  title: string;
  skills: string[];
  onAdd: (val: string) => void;
  onRemove: (val: string) => void;
  placeholder: string;
  badgeColor: string;
}

const SkillInputGroup: React.FC<SkillInputGroupProps> = ({
  title,
  skills,
  onAdd,
  onRemove,
  placeholder,
  badgeColor,
}) => {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      onAdd(inputValue);
      setInputValue('');
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-slate-300">{title}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="flex-1 px-3 py-1.5 text-xs bg-slate-900/60 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
        />
        <button
          type="button"
          onClick={() => {
            onAdd(inputValue);
            setInputValue('');
          }}
          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium rounded-xl transition-all shadow-md shadow-indigo-600/20"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-1.5 pt-1">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${badgeColor}`}
          >
            {skill}
            <button
              type="button"
              onClick={() => onRemove(skill)}
              className="hover:opacity-75 focus:outline-none"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};
