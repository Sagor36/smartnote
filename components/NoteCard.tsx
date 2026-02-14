
import React from 'react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onDelete: () => void;
  onCopy: () => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onCopy }) => {
  return (
    <div
      onClick={onCopy}
      className="group relative bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer active:scale-[0.98] animated-border p-3.5"
    >
      <div className="flex items-start justify-between mb-1">
        <p className="text-slate-700 text-[13px] sm:text-sm whitespace-pre-wrap leading-relaxed pr-6 flex-1">
          {note.content}
        </p>
        
        {/* Hide delete for presets */}
        {!note.isPreset && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="p-1 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors opacity-0 group-hover:opacity-100"
            title="Delete custom note"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-2 flex items-center justify-between text-[9px] uppercase tracking-wider font-bold">
        <div className="flex items-center gap-2">
          {note.isPreset ? (
            <span className="px-1.5 py-0.5 bg-indigo-50 text-indigo-500 rounded border border-indigo-100">Permanent Preset</span>
          ) : (
            <span className="text-slate-300">{new Date(note.createdAt).toLocaleDateString()}</span>
          )}
        </div>
        
        <div className="flex items-center gap-1 text-slate-300 group-hover:text-indigo-400 transition-colors opacity-0 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" />
          </svg>
          Copy
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
