import React from 'react';
import { ResumeSettings, TemplateStyle, FontFamily, FontSize } from '../types';
import { Palette, Type, Layout, Check } from 'lucide-react';

interface TemplateSelectorProps {
  settings: ResumeSettings;
  onChange: (settings: ResumeSettings) => void;
}

const TEMPLATES: Array<{ id: TemplateStyle; name: string; desc: string }> = [
  { id: 'modern', name: 'Modern Accent', desc: 'Clean header with subtle color accent & sleek layout.' },
  { id: 'executive', name: 'Executive Classic', desc: 'Formal centered typography designed for senior leadership.' },
  { id: 'minimalist', name: 'Minimalist', desc: 'Lightweight layout with ample whitespace & subtle borders.' },
  { id: 'tech', name: 'Tech Sleek', desc: 'Developer-focused dark banner with chip stack tags.' },
  { id: 'classic', name: 'Classic ATS Single-Column', desc: 'Strict single-column layout optimized for 100% ATS parser accuracy.' },
];

const COLORS = [
  { name: 'Indigo', hex: '#4f46e5' },
  { name: 'Navy Slate', hex: '#1e293b' },
  { name: 'Emerald', hex: '#059669' },
  { name: 'Teal', hex: '#0d9488' },
  { name: 'Crimson', hex: '#dc2626' },
  { name: 'Violet', hex: '#7c3aed' },
  { name: 'Amber', hex: '#d97706' },
];

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({ settings, onChange }) => {
  return (
    <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-xl space-y-6">
      {/* Templates Grid */}
      <div>
        <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
          <Layout className="w-4 h-4 text-indigo-400" /> Select Layout Template
        </h3>
        <p className="text-xs text-slate-400 mb-4">Choose from 5 professionally designed resume layouts.</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TEMPLATES.map((tmpl) => (
            <button
              key={tmpl.id}
              onClick={() => onChange({ ...settings, template: tmpl.id })}
              className={`p-4 rounded-xl border text-left transition-all ${
                settings.template === tmpl.id
                  ? 'border-indigo-500 ring-2 ring-indigo-500/30 bg-indigo-500/20'
                  : 'border-white/10 hover:border-white/20 bg-slate-800/40'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-xs text-white">{tmpl.name}</span>
                {settings.template === tmpl.id && <Check className="w-4 h-4 text-indigo-400" />}
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">{tmpl.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Color Accent Picker */}
      <div>
        <h3 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
          <Palette className="w-4 h-4 text-indigo-400" /> Primary Accent Color
        </h3>
        <p className="text-xs text-slate-400 mb-3">Customizes headers, section titles, and active icons.</p>

        <div className="flex flex-wrap gap-3">
          {COLORS.map((c) => (
            <button
              key={c.hex}
              onClick={() => onChange({ ...settings, primaryColor: c.hex })}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform ${
                settings.primaryColor === c.hex ? 'scale-110 ring-2 ring-offset-2 ring-offset-slate-900 ring-white' : 'hover:scale-105'
              }`}
              style={{ backgroundColor: c.hex }}
              title={c.name}
            >
              {settings.primaryColor === c.hex && <Check className="w-4 h-4 text-white" />}
            </button>
          ))}
        </div>
      </div>

      {/* Typography & Spacing Options */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center gap-1">
            <Type className="w-3.5 h-3.5 text-slate-400" /> Font Family
          </label>
          <select
            value={settings.fontFamily}
            onChange={(e) => onChange({ ...settings, fontFamily: e.target.value as FontFamily })}
            className="w-full text-xs bg-slate-900/60 border border-white/10 rounded-xl p-2 text-slate-100 focus:outline-none focus:border-indigo-500"
          >
            <option value="sans" className="bg-slate-900 text-slate-100">Clean Sans-Serif (Modern)</option>
            <option value="serif" className="bg-slate-900 text-slate-100">Classic Serif (Executive)</option>
            <option value="mono" className="bg-slate-900 text-slate-100">Developer Monospace (Tech)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Font Scale</label>
          <select
            value={settings.fontSize}
            onChange={(e) => onChange({ ...settings, fontSize: e.target.value as FontSize })}
            className="w-full text-xs bg-slate-900/60 border border-white/10 rounded-xl p-2 text-slate-100 focus:outline-none focus:border-indigo-500"
          >
            <option value="compact" className="bg-slate-900 text-slate-100">Compact (Fit 1 Page)</option>
            <option value="normal" className="bg-slate-900 text-slate-100">Normal (Balanced)</option>
            <option value="spacious" className="bg-slate-900 text-slate-100">Spacious (Detailed)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-300 mb-1">Section Spacing</label>
          <select
            value={settings.lineSpacing}
            onChange={(e) => onChange({ ...settings, lineSpacing: e.target.value as any })}
            className="w-full text-xs bg-slate-900/60 border border-white/10 rounded-xl p-2 text-slate-100 focus:outline-none focus:border-indigo-500"
          >
            <option value="tight" className="bg-slate-900 text-slate-100">Tight</option>
            <option value="normal" className="bg-slate-900 text-slate-100">Normal</option>
            <option value="relaxed" className="bg-slate-900 text-slate-100">Relaxed</option>
          </select>
        </div>
      </div>
    </div>
  );
};
