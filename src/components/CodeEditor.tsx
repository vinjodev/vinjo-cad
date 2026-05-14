"use client";

import React, { useState } from 'react';
import { Sparkles, Save, RotateCcw } from 'lucide-react';

interface CodeEditorProps {
  code: string;
  onSave: (newCode: string) => void;
}

export default function CodeEditor({ code, onSave }: CodeEditorProps) {
  const [currentCode, setCurrentCode] = useState(code);
  const [refinement, setRefinement] = useState('');
  const [isRefining, setIsRefining] = useState(false);

  const handleRefine = () => {
    if (!refinement.trim()) return;

    setIsRefining(true);
    // Simulate AI refinement
    setTimeout(() => {
      const refinedCode = currentCode + "\n// Refined with AI: " + refinement + "\n// Added extra detail for better fit\n";
      setCurrentCode(refinedCode);
      setIsRefining(false);
      setRefinement('');
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 text-slate-300 font-mono text-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">OpenSCAD Code</span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentCode(code)}
            className="p-1 hover:bg-slate-700 rounded transition-colors"
            title="Reset to Original"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => onSave(currentCode)}
            className="flex items-center gap-1 px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded text-xs transition-colors"
          >
            <Save className="w-3 h-3" />
            Save Changes
          </button>
        </div>
      </div>

      <textarea
        value={currentCode}
        onChange={(e) => setCurrentCode(e.target.value)}
        className="flex-1 p-4 bg-transparent outline-none resize-none leading-relaxed"
        spellCheck={false}
      />

      <div className="p-4 bg-slate-800 border-t border-slate-700">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-semibold text-slate-300">Refine with Vinjo AI</span>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={refinement}
            onChange={(e) => setRefinement(e.target.value)}
            placeholder="e.g., 'Make the slots slightly wider' or 'Add rounded corners'"
            className="flex-1 bg-slate-900 border border-slate-700 rounded px-3 py-2 text-xs focus:outline-none focus:border-blue-500 transition-colors"
            onKeyDown={(e) => e.key === 'Enter' && handleRefine()}
          />
          <button
            onClick={handleRefine}
            disabled={isRefining || !refinement.trim()}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white rounded text-xs transition-colors flex items-center gap-2"
          >
            {isRefining ? (
              <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : 'Refine'}
          </button>
        </div>
      </div>
    </div>
  );
}
