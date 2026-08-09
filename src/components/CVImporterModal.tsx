import React, { useState } from 'react';
import { X, FileText, Sparkles, Check, RefreshCw, AlertCircle, Copy, Code, ArrowRight } from 'lucide-react';
import { CandidateInfo } from '../types';
import { INITIAL_CV_TEXT } from '../data/initialPortfolioData';

interface CVImporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyData: (data: CandidateInfo, method: string) => void;
}

export const CVImporterModal: React.FC<CVImporterModalProps> = ({
  isOpen,
  onClose,
  onApplyData,
}) => {
  const [cvText, setCvText] = useState<string>(INITIAL_CV_TEXT);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [extractedData, setExtractedData] = useState<CandidateInfo | null>(null);
  const [parseMethod, setParseMethod] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  if (!isOpen) return null;

  const handleParseCV = async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const response = await fetch('/api/parse-cv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cvText }),
      });

      const json = await response.json();
      if (json.success && json.data) {
        setExtractedData(json.data);
        setParseMethod(json.method || 'regex-parser');
      } else {
        throw new Error(json.error || 'Failed to extract CV data');
      }
    } catch (err: any) {
      console.error('CV Parse error:', err);
      setErrorMsg(err.message || 'Error communicating with parser');
    } finally {
      setIsLoading(false);
    }
  };

  const handleApply = () => {
    if (extractedData) {
      onApplyData(extractedData, parseMethod || 'custom-extract');
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-5xl max-h-[92vh] bg-[#0A0A0A] border border-white/20 shadow-2xl overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#121212]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black border border-white/20 text-[#CCFF00] flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white">
                Automatic CV Extractor & Re-Populator
              </h3>
              <p className="text-xs font-mono text-white/50">
                Paste any updated CV or raw text to dynamically extract projects, experience, skills, and portfolio fields.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-[#CCFF00] hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Left Column: Input CV Text */}
          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#CCFF00]">
                  Raw CV / Resume Text Input
                </label>
                <button
                  onClick={() => setCvText(INITIAL_CV_TEXT)}
                  className="text-xs text-[#CCFF00] font-bold uppercase hover:underline"
                >
                  Reset to Default CV
                </button>
              </div>

              <textarea
                value={cvText}
                onChange={(e) => setCvText(e.target.value)}
                rows={16}
                placeholder="Paste raw CV text here..."
                className="w-full p-4 border border-white/20 bg-black font-mono text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#CCFF00] leading-relaxed"
              />
            </div>

            {errorMsg && (
              <div className="p-3 bg-white/5 border border-rose-500 text-xs text-rose-300 flex items-center gap-2 font-mono">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              onClick={handleParseCV}
              disabled={isLoading || !cvText.trim()}
              className="w-full py-3.5 bg-[#CCFF00] hover:bg-white disabled:opacity-50 text-black font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>EXTRACTING & PARSING SECTIONS...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 fill-current" />
                  <span>EXTRACT DATA & AUTO-POPULATE</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Extracted Preview */}
          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#CCFF00]">
                  Extracted Portfolio Schema
                </label>
                {parseMethod && (
                  <span className="px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider bg-[#CCFF00] text-black">
                    METHOD: {parseMethod}
                  </span>
                )}
              </div>

              {extractedData ? (
                <div className="p-4 border border-white/20 bg-black text-white font-mono text-xs space-y-3 max-h-[380px] overflow-y-auto">
                  <div className="border-b border-white/10 pb-2">
                    <p className="text-[#CCFF00] font-bold">{extractedData.name} - {extractedData.title}</p>
                    <p className="text-white/50 text-[11px]">{extractedData.location} | {extractedData.phone} | {extractedData.email}</p>
                  </div>

                  <div>
                    <span className="text-[#CCFF00] font-bold block mb-1 uppercase">Projects Extracted ({extractedData.projects?.length || 0}):</span>
                    {extractedData.projects?.map((p, i) => (
                      <div key={i} className="pl-2 border-l border-[#CCFF00] my-1 text-[11px]">
                        <p className="text-white font-semibold">{p.title} ({p.technologies.join(', ')})</p>
                        <p className="text-white/50 truncate">{p.descriptionBullets?.[0]}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <span className="text-white/80 font-bold block mb-1 uppercase">Experience ({extractedData.experience?.length || 0}):</span>
                    {extractedData.experience?.map((e, i) => (
                      <div key={i} className="pl-2 border-l border-white/40 my-1 text-[11px]">
                        <p className="text-white font-semibold">{e.role} at {e.company} ({e.duration})</p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-[380px] border border-dashed border-white/20 bg-[#121212] flex flex-col items-center justify-center p-6 text-center text-white/50 space-y-3">
                  <Code className="w-12 h-12 text-white/20" />
                  <div>
                    <p className="font-bold text-white text-xs uppercase tracking-wider">No Extracted Data Loaded</p>
                    <p className="text-[11px] text-white/40 mt-1">Click "Extract Data & Auto-Populate" on the left to preview parsed portfolio sections.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Apply Action */}
            <button
              onClick={handleApply}
              disabled={!extractedData}
              className="w-full py-3.5 border border-[#CCFF00] hover:bg-[#CCFF00] hover:text-black disabled:opacity-30 text-[#CCFF00] font-extrabold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>APPLY EXTRACTED DATA TO PORTFOLIO</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-white/10 bg-[#121212] flex items-center justify-between text-xs font-mono text-white/50">
          <span>PARSES PROJECTS, EXPERIENCE, LEETCODE STATS, & CORE TECH.</span>
          <button onClick={onClose} className="font-bold text-white hover:text-[#CCFF00]">CLOSE WINDOW</button>
        </div>

      </div>
    </div>
  );
};
