import React, { useState } from 'react';
import { ResumeData, ResumeSettings } from './types';
import { SAMPLE_SOFTWARE_ENGINEER, SAMPLE_MARKETING_MANAGER } from './data/sampleResumes';
import { ResumeForm } from './components/ResumeForm';
import { ResumePreview } from './components/ResumePreview';
import { ATSChecker } from './components/ATSChecker';
import { JDMatcher } from './components/JDMatcher';
import { TemplateSelector } from './components/TemplateSelector';
import { ExportModal } from './components/ExportModal';
import { AuthModal } from './components/AuthModal';
import { PaymentModal } from './components/PaymentModal';
import { getStoredUser, saveStoredUser, UserProfile } from './utils/userStore';
import {
  FileText, ShieldCheck, Target, Palette, Download, Sparkles, RefreshCw, Eye, EyeOff, CheckCircle, User, QrCode, CreditCard
} from 'lucide-react';

export default function App() {
  const [resumeData, setResumeData] = useState<ResumeData>(SAMPLE_SOFTWARE_ENGINEER);
  const [settings, setSettings] = useState<ResumeSettings>({
    template: 'modern',
    primaryColor: '#4f46e5',
    fontFamily: 'sans',
    fontSize: 'normal',
    lineSpacing: 'normal',
  });

  const [currentUser, setCurrentUser] = useState<UserProfile>(() => getStoredUser());
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const [activeView, setActiveView] = useState<'editor' | 'ats' | 'jd' | 'templates' | 'export'>('editor');
  const [showLivePreview, setShowLivePreview] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUpdateUser = (updatedUser: UserProfile) => {
    setCurrentUser(updatedUser);
    saveStoredUser(updatedUser);
  };

  const loadSample = (sample: ResumeData, label: string) => {
    setResumeData(sample);
    showToast(`Loaded ${label} Sample Resume!`);
  };

  const handleClear = () => {
    setResumeData({
      personalInfo: {
        fullName: '',
        jobTitle: '',
        email: '',
        phone: '',
        location: '',
        linkedin: '',
        github: '',
        website: '',
        summary: '',
      },
      workExperience: [],
      education: [],
      skills: { technical: [], soft: [], tools: [], languages: [] },
      projects: [],
      certifications: [],
      customSections: [],
    });
    showToast('Cleared resume data.');
  };

  const handleLoadSavedResume = (loadedData: ResumeData, loadedSettings: ResumeSettings, title: string) => {
    setResumeData(loadedData);
    setSettings(loadedSettings);
    showToast(`Loaded "${title}" into builder!`);
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 font-sans flex flex-col relative overflow-hidden selection:bg-indigo-500/30">
      {/* AMBIENT FROSTED GLASS BACKGROUND GLOWS */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[140px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-600/20 rounded-full blur-[140px]" />
        <div className="absolute top-[35%] right-[25%] w-[35%] h-[35%] bg-purple-600/15 rounded-full blur-[140px]" />
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900/90 backdrop-blur-md text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-2xl border border-white/10 flex items-center gap-2 no-print">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          {toastMessage}
        </div>
      )}

      {/* Auth & Storage Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        currentUser={currentUser}
        onUpdateUser={handleUpdateUser}
        currentResumeData={resumeData}
        currentSettings={settings}
        onLoadResume={handleLoadSavedResume}
        onOpenPayment={() => {
          setIsAuthModalOpen(false);
          setIsPaymentModalOpen(true);
        }}
      />

      {/* Payment Gateway Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onPaymentSuccess={() => {
          showToast('Payment verified! Download pass activated.');
          setActiveView('export');
        }}
        currentUser={currentUser}
        onUpdateUser={handleUpdateUser}
      />

      {/* TOP HEADER */}
      <header className="relative z-40 bg-slate-950/60 backdrop-blur-xl border-b border-white/10 text-white sticky top-0 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600/80 backdrop-blur-sm rounded-xl border border-indigo-400/30 shadow-lg shadow-indigo-500/20">
              <Sparkles className="w-5 h-5 text-indigo-100" />
            </div>
            <div>
              <h1 className="text-base font-extrabold tracking-tight text-white flex items-center gap-2">
                Resume Builder & ATS Optimizer
              </h1>
              <p className="text-[11px] text-slate-400 hidden sm:block">AI-Powered Resume Creation, Cloud Storage & Instant Downloads</p>
            </div>
          </div>

          {/* Header Quick Controls */}
          <div className="flex items-center gap-2">
            
            {/* User Account / Saved Resumes Button */}
            <button
              onClick={() => setIsAuthModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-200 transition-all"
            >
              <User className="w-4 h-4 text-indigo-400" />
              <span className="hidden sm:inline">
                {currentUser.isLoggedIn ? currentUser.name : 'Sign In / Account'}
              </span>
              <span className="bg-indigo-500/30 text-indigo-200 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                {currentUser.savedResumes.length}
              </span>
            </button>

            {/* UPI Payment / Upgrade Button */}
            <button
              onClick={() => setIsPaymentModalOpen(true)}
              className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl border transition-all ${
                currentUser.isPremium
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 border-emerald-400/50 shadow-md shadow-emerald-600/20'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span className="hidden md:inline">{currentUser.isPremium ? 'Pass Active' : 'UPI Pay Pass (₹49)'}</span>
            </button>

            <button
              onClick={() => setActiveView('export')}
              className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-1.5 rounded-xl shadow-lg shadow-indigo-600/20 border border-indigo-400/30 transition-all"
            >
              <Download className="w-4 h-4" /> Download
            </button>
          </div>
        </div>
      </header>

      {/* NAVIGATION TABS BAR */}
      <nav className="relative z-30 bg-slate-900/60 backdrop-blur-xl border-b border-white/10 sticky top-16 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto scrollbar-none">
          <div className="flex gap-1.5 py-2">
            <button
              onClick={() => setActiveView('editor')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeView === 'editor'
                  ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/40 shadow-lg shadow-indigo-500/10 backdrop-blur-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4" /> 1. Resume Builder
            </button>

            <button
              onClick={() => setActiveView('ats')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeView === 'ats'
                  ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/40 shadow-lg shadow-indigo-500/10 backdrop-blur-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <ShieldCheck className="w-4 h-4" /> 2. ATS Checker & Score
            </button>

            <button
              onClick={() => setActiveView('jd')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeView === 'jd'
                  ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/40 shadow-lg shadow-indigo-500/10 backdrop-blur-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Target className="w-4 h-4" /> 3. Compare with Job Description
            </button>

            <button
              onClick={() => setActiveView('templates')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeView === 'templates'
                  ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/40 shadow-lg shadow-indigo-500/10 backdrop-blur-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Palette className="w-4 h-4" /> 4. Templates & Design
            </button>

            <button
              onClick={() => setActiveView('export')}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                activeView === 'export'
                  ? 'bg-indigo-600/30 text-indigo-200 border border-indigo-500/40 shadow-lg shadow-indigo-500/10 backdrop-blur-md'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Download className="w-4 h-4" /> 5. Download & Export
            </button>
          </div>

          <button
            onClick={() => setShowLivePreview(!showLivePreview)}
            className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md"
          >
            {showLivePreview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showLivePreview ? 'Hide Live Preview' : 'Show Live Preview'}
          </button>
        </div>
      </nav>

      {/* MAIN CONTAINER */}
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className={`grid grid-cols-1 ${showLivePreview ? 'lg:grid-cols-12' : 'lg:grid-cols-1'} gap-6`}>
          {/* Main Action Workspace */}
          <div className={`${showLivePreview ? 'lg:col-span-7 xl:col-span-6' : 'col-span-1'} space-y-6 no-print`}>
            {activeView === 'editor' && (
              <ResumeForm data={resumeData} onChange={setResumeData} />
            )}

            {activeView === 'ats' && (
              <ATSChecker data={resumeData} />
            )}

            {activeView === 'jd' && (
              <JDMatcher data={resumeData} onUpdateResume={setResumeData} />
            )}

            {activeView === 'templates' && (
              <TemplateSelector settings={settings} onChange={setSettings} />
            )}

            {activeView === 'export' && (
              <ExportModal
                data={resumeData}
                settings={settings}
                onImportJSON={setResumeData}
                onOpenPayment={() => setIsPaymentModalOpen(true)}
              />
            )}
          </div>

          {/* Sticky Live Preview Panel */}
          {showLivePreview && (
            <div className="lg:col-span-5 xl:col-span-6 sticky top-36 self-start space-y-3">
              <div className="flex justify-between items-center text-xs font-bold text-slate-300 uppercase tracking-wider no-print px-1">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Live Document Preview
                </span>
                <span className="text-slate-400 font-normal">Real-time sync</span>
              </div>
              <div className="max-h-[82vh] overflow-y-auto pr-1 rounded-2xl scrollbar-none border border-white/10 bg-slate-900/40 backdrop-blur-xl p-3 shadow-2xl">
                <ResumePreview data={resumeData} settings={settings} />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* PRINT-ONLY CONTAINER */}
      <div className="hidden print:block">
        <ResumePreview data={resumeData} settings={settings} printMode={true} />
      </div>
    </div>
  );
}

