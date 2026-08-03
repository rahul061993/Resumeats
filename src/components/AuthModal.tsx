import React, { useState } from 'react';
import { UserProfile, SavedResume } from '../utils/userStore';
import { ResumeData, ResumeSettings } from '../types';
import {
  User, LogIn, UserPlus, LogOut, Save, FolderOpen, Trash2, Copy, Plus, Check,
  Sparkles, ShieldCheck, CreditCard, ChevronRight, Mail, Lock, CheckCircle2, AlertCircle
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
  currentResumeData: ResumeData;
  currentSettings: ResumeSettings;
  onLoadResume: (data: ResumeData, settings: ResumeSettings, title: string) => void;
  onOpenPayment: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onUpdateUser,
  currentResumeData,
  currentSettings,
  onLoadResume,
  onOpenPayment,
}) => {
  const [activeTab, setActiveTab] = useState<'login' | 'register' | 'my_resumes'>('my_resumes');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  // Resume title input
  const [newResumeTitle, setNewResumeTitle] = useState('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const showNotification = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(null), 3000);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;

    const loggedInUser: UserProfile = {
      ...currentUser,
      email: email.trim(),
      name: email.split('@')[0] || 'Member',
      isLoggedIn: true,
    };
    onUpdateUser(loggedInUser);
    showNotification(`Welcome back, ${loggedInUser.name}!`);
    setActiveTab('my_resumes');
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim() || !name.trim()) return;

    const newProfile: UserProfile = {
      ...currentUser,
      id: `user_${Date.now()}`,
      email: email.trim(),
      name: name.trim(),
      isLoggedIn: true,
    };
    onUpdateUser(newProfile);
    showNotification(`Account created for ${newProfile.name}!`);
    setActiveTab('my_resumes');
  };

  const handleDemoLogin = (role: 'tech' | 'marketing') => {
    if (role === 'tech') {
      const demoTech: UserProfile = {
        ...currentUser,
        id: 'user_tech',
        email: 'rahul.dev@example.com',
        name: 'Rahul Sharma',
        isLoggedIn: true,
      };
      onUpdateUser(demoTech);
      showNotification('Signed in as Rahul (Senior Developer)');
    } else {
      const demoMkt: UserProfile = {
        ...currentUser,
        id: 'user_mkt',
        email: 'priya.marketing@example.com',
        name: 'Priya Patel',
        isLoggedIn: true,
      };
      onUpdateUser(demoMkt);
      showNotification('Signed in as Priya (Growth Lead)');
    }
    setActiveTab('my_resumes');
  };

  const handleLogout = () => {
    onUpdateUser({
      ...currentUser,
      isLoggedIn: false,
    });
    showNotification('Logged out successfully.');
    setActiveTab('login');
  };

  const handleSaveCurrentResume = () => {
    const titleToUse = newResumeTitle.trim() || currentResumeData.personalInfo.fullName
      ? `${currentResumeData.personalInfo.fullName} Resume`
      : `My Resume (${new Date().toLocaleDateString()})`;

    const newResume: SavedResume = {
      id: `res_${Date.now()}`,
      title: titleToUse,
      updatedAt: new Date().toISOString(),
      targetRole: currentResumeData.personalInfo.jobTitle || 'Custom Role',
      data: currentResumeData,
      settings: currentSettings,
    };

    const updatedList = [newResume, ...currentUser.savedResumes];
    const updatedUser = {
      ...currentUser,
      savedResumes: updatedList,
    };

    onUpdateUser(updatedUser);
    setNewResumeTitle('');
    showNotification(`Saved "${titleToUse}" to your account!`);
  };

  const handleDeleteResume = (id: string, title: string) => {
    const filtered = currentUser.savedResumes.filter((r) => r.id !== id);
    onUpdateUser({
      ...currentUser,
      savedResumes: filtered,
    });
    showNotification(`Deleted "${title}"`);
  };

  const handleDuplicateResume = (resume: SavedResume) => {
    const copy: SavedResume = {
      ...resume,
      id: `res_${Date.now()}`,
      title: `${resume.title} (Copy)`,
      updatedAt: new Date().toISOString(),
    };
    onUpdateUser({
      ...currentUser,
      savedResumes: [copy, ...currentUser.savedResumes],
    });
    showNotification(`Duplicated "${resume.title}"`);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900/95 backdrop-blur-2xl rounded-2xl max-w-2xl w-full border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-slate-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-indigo-600/30 rounded-xl border border-indigo-500/40 text-indigo-300">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                {currentUser.isLoggedIn ? `Account: ${currentUser.name}` : 'User Authentication & Cloud Storage'}
              </h3>
              <p className="text-xs text-slate-400">
                {currentUser.isLoggedIn
                  ? `${currentUser.savedResumes.length} saved resume(s) in your account`
                  : 'Sign in to save multiple resume versions & access premium downloads'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Success Alert */}
        {successMsg && (
          <div className="bg-emerald-500/20 border-b border-emerald-500/30 px-5 py-2 text-xs text-emerald-300 font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {successMsg}
          </div>
        )}

        {/* Tabs Bar */}
        <div className="flex border-b border-white/10 bg-slate-900/60 px-5 gap-4 pt-3">
          {currentUser.isLoggedIn ? (
            <>
              <button
                onClick={() => setActiveTab('my_resumes')}
                className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                  activeTab === 'my_resumes'
                    ? 'border-indigo-500 text-indigo-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <FolderOpen className="w-4 h-4" /> My Stored Resumes ({currentUser.savedResumes.length})
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setActiveTab('login')}
                className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                  activeTab === 'login'
                    ? 'border-indigo-500 text-indigo-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <LogIn className="w-4 h-4" /> Sign In
              </button>
              <button
                onClick={() => setActiveTab('register')}
                className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                  activeTab === 'register'
                    ? 'border-indigo-500 text-indigo-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <UserPlus className="w-4 h-4" /> Create Account
              </button>
              <button
                onClick={() => setActiveTab('my_resumes')}
                className={`pb-3 text-xs font-bold flex items-center gap-1.5 border-b-2 transition-all ${
                  activeTab === 'my_resumes'
                    ? 'border-indigo-500 text-indigo-300'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                <FolderOpen className="w-4 h-4" /> Saved Resumes (Guest Mode)
              </button>
            </>
          )}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* TAB: LOGIN */}
          {activeTab === 'login' && !currentUser.isLoggedIn && (
            <div className="space-y-6 max-w-md mx-auto py-2">
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900/80 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900/80 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all shadow-lg shadow-indigo-600/20"
                >
                  Sign In to Account
                </button>
              </form>

              {/* Quick Demo Login Buttons */}
              <div className="pt-4 border-t border-white/10 space-y-3 text-center">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Or Instant Demo Login</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => handleDemoLogin('tech')}
                    className="p-3 bg-slate-800/60 hover:bg-slate-800 border border-white/10 rounded-xl text-left space-y-1 transition-all"
                  >
                    <div className="text-xs font-bold text-indigo-300">Rahul (Tech Lead)</div>
                    <div className="text-[10px] text-slate-400">2 Resumes Stored</div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDemoLogin('marketing')}
                    className="p-3 bg-slate-800/60 hover:bg-slate-800 border border-white/10 rounded-xl text-left space-y-1 transition-all"
                  >
                    <div className="text-xs font-bold text-emerald-300">Priya (Growth Lead)</div>
                    <div className="text-[10px] text-slate-400">1 Resume Stored</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB: REGISTER */}
          {activeTab === 'register' && !currentUser.isLoggedIn && (
            <div className="space-y-4 max-w-md mx-auto py-2">
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3 py-2 text-xs bg-slate-900/80 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-3 py-2 text-xs bg-slate-900/80 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Create Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 text-xs bg-slate-900/80 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl transition-all shadow-lg shadow-indigo-600/20"
                >
                  Create Free Account
                </button>
              </form>
            </div>
          )}

          {/* TAB: MY STORED RESUMES */}
          {activeTab === 'my_resumes' && (
            <div className="space-y-6">
              
              {/* Account Header Banner if logged in */}
              {currentUser.isLoggedIn ? (
                <div className="p-4 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-10 h-10 rounded-full border border-indigo-400/40 object-cover"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        {currentUser.name}
                        {currentUser.isPremium ? (
                          <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">
                            PRO UNLOCKED
                          </span>
                        ) : (
                          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] px-2 py-0.5 rounded-full font-bold">
                            FREE ACCOUNT
                          </span>
                        )}
                      </h4>
                      <p className="text-xs text-slate-400">{currentUser.email}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 w-full sm:w-auto">
                    {!currentUser.isPremium && (
                      <button
                        onClick={onOpenPayment}
                        className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-md hover:brightness-110 transition-all"
                      >
                        <Sparkles className="w-3.5 h-3.5" /> Upgrade Pro
                      </button>
                    )}
                    <button
                      onClick={handleLogout}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold rounded-xl border border-white/10 transition-colors flex items-center gap-1"
                    >
                      <LogOut className="w-3.5 h-3.5" /> Logout
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-slate-800/40 border border-white/10 flex items-center justify-between">
                  <p className="text-xs text-slate-300">
                    You are currently in Guest Mode. Sign in to sync your saved resumes across devices.
                  </p>
                  <button
                    onClick={() => setActiveTab('login')}
                    className="text-xs font-bold text-indigo-300 hover:text-white underline"
                  >
                    Sign In
                  </button>
                </div>
              )}

              {/* Save Current Resume Widget */}
              <div className="p-4 rounded-xl border border-indigo-500/30 bg-slate-900/80 space-y-3">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <Save className="w-4 h-4 text-indigo-400" /> Save Current Working Resume
                </h4>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newResumeTitle}
                    onChange={(e) => setNewResumeTitle(e.target.value)}
                    placeholder={`e.g. ${currentResumeData.personalInfo.fullName || 'My Senior Resume'} - V2`}
                    className="flex-1 px-3 py-2 text-xs bg-slate-950 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                  <button
                    onClick={handleSaveCurrentResume}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl transition-all shadow-md shadow-indigo-600/20 flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" /> Save Resume
                  </button>
                </div>
              </div>

              {/* List of Stored Resumes */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Your Resume Collections ({currentUser.savedResumes.length})
                </h4>

                {currentUser.savedResumes.length === 0 ? (
                  <div className="py-8 text-center text-slate-500 text-xs">
                    No saved resumes yet. Click "Save Resume" above to store your first resume version!
                  </div>
                ) : (
                  <div className="space-y-2">
                    {currentUser.savedResumes.map((resume) => (
                      <div
                        key={resume.id}
                        className="p-4 rounded-xl border border-white/10 bg-slate-800/40 hover:bg-slate-800/70 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3"
                      >
                        <div className="space-y-1">
                          <h5 className="text-sm font-bold text-white flex items-center gap-2">
                            {resume.title}
                          </h5>
                          <div className="text-[11px] text-slate-400 flex items-center gap-3">
                            <span>Target: {resume.targetRole || 'Software'}</span>
                            <span>•</span>
                            <span>Updated: {new Date(resume.updatedAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                          <button
                            onClick={() => {
                              onLoadResume(resume.data, resume.settings, resume.title);
                              showNotification(`Loaded "${resume.title}" into workspace!`);
                              onClose();
                            }}
                            className="px-3 py-1.5 bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-200 border border-indigo-500/30 text-xs font-bold rounded-xl transition-all flex items-center gap-1"
                          >
                            <FolderOpen className="w-3.5 h-3.5" /> Load
                          </button>

                          <button
                            onClick={() => handleDuplicateResume(resume)}
                            title="Duplicate version"
                            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl border border-white/10 transition-colors"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => handleDeleteResume(resume.id, resume.title)}
                            title="Delete resume"
                            className="p-1.5 text-slate-400 hover:text-rose-400 bg-slate-800 hover:bg-slate-700 rounded-xl border border-white/10 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
