
import React, { useState } from 'react';
import { generateMarketingCopy } from '../services/geminiService';
import { CopySuggestion, LoadingStatus } from '../types';

interface GeminiCopyWriterProps {
  onUpdate: (copy: CopySuggestion) => void;
}

const GeminiCopyWriter: React.FC<GeminiCopyWriterProps> = ({ onUpdate }) => {
  const [product, setProduct] = useState('');
  const [audience, setAudience] = useState('');
  const [status, setStatus] = useState<LoadingStatus>(LoadingStatus.IDLE);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !audience) return;

    setStatus(LoadingStatus.LOADING);
    try {
      const result = await generateMarketingCopy(product, audience);
      onUpdate(result);
      setStatus(LoadingStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(LoadingStatus.ERROR);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-xl border border-slate-200">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M11.3 1.047a1 1 0 01.897.95V4.6a.5.5 0 00.445.498l3.011.302a1 1 0 01.897.95v3.3a.5.5 0 00.445.498l3.011.302a1 1 0 01.897.95v3.3a1 1 0 01-.897.95l-3.011.302a.5.5 0 00-.445.498v3.3a1 1 0 01-.897.95l-3.3-.301a.5.5 0 00-.498.445l-.302 3.011a1 1 0 01-.95.897h-3.3a1 1 0 01-.95-.897l-.302-3.011a.5.5 0 00-.498-.445l-3.3.301a1 1 0 01-.95-.897v-3.3a.5.5 0 00-.445-.498l-3.011-.302a1 1 0 01-.897-.95v-3.3a.5.5 0 00-.445-.498L1.047 6.3a1 1 0 01-.95-.897V2.103a1 1 0 01.95-.897l3.3.301a.5.5 0 00.498-.445L5.15.15a1 1 0 01.95-.897h3.3z" clipRule="evenodd" />
          </svg>
        </div>
        <h3 className="font-bold text-slate-800">AI Copywriting Assistant</h3>
      </div>
      <p className="text-sm text-slate-500 mb-6">Test your HubSpot integration by simulating real-time landing page updates with Gemini AI.</p>
      
      <form onSubmit={handleGenerate} className="space-y-4">
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Product Name</label>
          <input 
            type="text" 
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="e.g. Acme Analytics"
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Target Audience</label>
          <input 
            type="text" 
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            placeholder="e.g. Startup Founders"
            className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
          />
        </div>
        <button 
          disabled={status === LoadingStatus.LOADING}
          className={`w-full py-3 rounded-xl font-bold text-white transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
            status === LoadingStatus.LOADING ? 'bg-slate-400' : 'bg-slate-900 hover:bg-slate-800 shadow-lg'
          }`}
        >
          {status === LoadingStatus.LOADING ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Generating...
            </>
          ) : 'Update Landing Page'}
        </button>
      </form>

      {status === LoadingStatus.ERROR && (
        <p className="mt-3 text-red-500 text-xs font-medium">Failed to generate copy. Please try again.</p>
      )}
    </div>
  );
};

export default GeminiCopyWriter;
