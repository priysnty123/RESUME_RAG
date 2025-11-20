import React, { useState } from 'react';
import Upload from './Upload.js';
import  Dashboard from './Dashboard.js';
import Chat from './Chat.js';
import type { AnalysisResult } from '../types.js';

const App: React.FC = () => {
  const [resumeId, setResumeId] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-gray-900">
      <header className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">JT</div>
             <h1 className="text-xl font-bold text-gray-800">JobTalk Assessment</h1>
          </div>
          {resumeId && (
            <button 
              onClick={() => { setResumeId(null); setAnalysis(null); }}
              className="text-sm text-blue-600 hover:text-blue-800 font-medium"
            >
              New Analysis
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!resumeId ? (
          <Upload 
            onUploadSuccess={(id: string, data: AnalysisResult) => {
              setResumeId(id);
              setAnalysis(data);
            }} 
          />
        ) : (
          <div className="space-y-8">
            {/* Fade in animation */}
            {analysis && <Dashboard data={analysis} />}
            
            <div className="grid grid-cols-1 gap-6">
               <Chat resumeId={resumeId} />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;