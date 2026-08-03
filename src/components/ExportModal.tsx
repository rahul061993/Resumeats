import React, { useState } from 'react';
import { ResumeData, ResumeSettings } from '../types';
import { downloadFile } from '../utils/exportUtils';
import { isPaymentUnlocked } from '../utils/userStore';
import { Download, FileText, Code, Printer, Upload, Sparkles, ShieldCheck, QrCode } from 'lucide-react';

interface ExportModalProps {
  data: ResumeData;
  settings: ResumeSettings;
  onImportJSON: (importedData: ResumeData) => void;
  onOpenPayment?: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ data, settings, onImportJSON, onOpenPayment }) => {
  const [importError, setImportError] = useState('');

  const checkPaymentOrExecute = (action: () => void) => {
    if (isPaymentUnlocked()) {
      action();
    } else if (onOpenPayment) {
      onOpenPayment();
    } else {
      action();
    }
  };

  // PDF Print Handler
  const handlePrintPDF = () => {
    checkPaymentOrExecute(() => window.print());
  };

  // JSON Backup Download
  const handleDownloadJSON = () => {
    checkPaymentOrExecute(() => {
      const jsonStr = JSON.stringify(data, null, 2);
      downloadFile(jsonStr, `${data.personalInfo.fullName.replace(/\s+/g, '_')}_ResumeData.json`, 'application/json');
    });
  };

  // Word (.doc) Download
  const handleDownloadWord = () => {
    checkPaymentOrExecute(() => {
      const printableElement = document.getElementById('printable-resume');
      const wordContent = `
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><title>${data.personalInfo.fullName} Resume</title></head>
<body>
  ${printableElement ? printableElement.innerHTML : ''}
</body>
</html>`;
      downloadFile(wordContent, `${data.personalInfo.fullName.replace(/\s+/g, '_')}_Resume.doc`, 'application/msword');
    });
  };

  // Import JSON File Upload
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImportError('');
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.personalInfo) {
          onImportJSON(parsed);
        } else {
          setImportError('Invalid JSON format. Missing personalInfo fields.');
        }
      } catch (err) {
        setImportError('Could not parse JSON file. Please check file validity.');
      }
    };
    reader.readAsText(file);
  };

  const unlocked = isPaymentUnlocked();

  return (
    <div className="space-y-6">
      {/* Payment Status Banner */}
      <div className={`p-4 rounded-2xl border ${unlocked ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-indigo-600/15 border-indigo-500/30'} backdrop-blur-md flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3`}>
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl border ${unlocked ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'}`}>
            {unlocked ? <ShieldCheck className="w-5 h-5" /> : <QrCode className="w-5 h-5" />}
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              {unlocked ? 'Download Pass Active' : 'UPI & Card Payment Integration'}
              {unlocked && (
                <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] px-2 py-0.5 rounded-full font-bold">
                  UNLOCKED
                </span>
              )}
            </h4>
            <p className="text-xs text-slate-300">
              {unlocked
                ? 'You have unlimited download access enabled.'
                : 'Instant UPI (GPay, PhonePe, Paytm, BHIM) and Credit/Debit card checkout.'}
            </p>
          </div>
        </div>

        {onOpenPayment && (
          <button
            onClick={onOpenPayment}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all shadow-md flex items-center gap-1.5 ${
              unlocked
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10'
                : 'bg-emerald-600 hover:bg-emerald-500 text-slate-950 shadow-emerald-600/20 font-black'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {unlocked ? 'Manage Pass' : 'Unlock Downloads (UPI ₹49)'}
          </button>
        )}
      </div>

      <div className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-white/10 p-6 shadow-xl space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Download className="w-5 h-5 text-indigo-400" /> Export & Download Resume
        </h3>
        <p className="text-xs text-slate-400">
          Download your completed resume in PDF, Word, or JSON formats for ATS applications, recruiters, or data backups.
        </p>

        {/* Primary Download Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {/* PDF Card */}
          <div className="p-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md space-y-3">
            <div className="flex items-center gap-2 text-indigo-200 font-bold text-sm">
              <Printer className="w-5 h-5 text-indigo-400" /> PDF Document (.pdf)
            </div>
            <p className="text-xs text-slate-300">High-resolution vector print output. Ideal for submitting to human recruiters.</p>
            <button
              onClick={handlePrintPDF}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2.5 rounded-xl shadow-lg shadow-indigo-600/20 transition-all flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Print / Save PDF
            </button>
          </div>

          {/* Word (.doc) Card */}
          <div className="p-4 rounded-xl border border-white/10 bg-slate-800/40 backdrop-blur-md space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <FileText className="w-5 h-5 text-blue-400" /> MS Word Document (.doc)
            </div>
            <p className="text-xs text-slate-300">Microsoft Word compatible document format for editing or ATS portals.</p>
            <button
              onClick={handleDownloadWord}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2.5 rounded-xl shadow-md transition-colors"
            >
              Download .doc
            </button>
          </div>

          {/* JSON Backup Card */}
          <div className="p-4 rounded-xl border border-white/10 bg-slate-800/40 backdrop-blur-md space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <Code className="w-5 h-5 text-sky-400" /> JSON Backup (.json)
            </div>
            <p className="text-xs text-slate-300">Raw data backup. Save locally to restore and edit your resume later.</p>
            <button
              onClick={handleDownloadJSON}
              className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs py-2.5 rounded-xl shadow-md transition-colors"
            >
              Download JSON Schema
            </button>
          </div>
        </div>

        {/* Import Backup Section */}
        <div className="mt-6 pt-4 border-t border-white/10 space-y-2">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
            <Upload className="w-4 h-4 text-slate-400" /> Restore / Import Resume Data (JSON)
          </h4>
          <p className="text-xs text-slate-400">Upload a previously downloaded `.json` resume backup file to load all sections instantly.</p>

          <div className="flex items-center gap-3 pt-1">
            <input
              type="file"
              accept=".json"
              onChange={handleFileUpload}
              className="text-xs text-slate-300 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-indigo-500/20 file:text-indigo-200 hover:file:bg-indigo-500/30 cursor-pointer"
            />
          </div>
          {importError && <p className="text-xs text-rose-400 font-semibold">{importError}</p>}
        </div>
      </div>
    </div>
  );
};

