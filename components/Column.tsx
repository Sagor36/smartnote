
import React, { useState } from 'react';
import { ColumnType, Note } from '../types';
import NoteCard from './NoteCard';

interface ColumnProps {
  title: string;
  subtitle: string;
  type: ColumnType;
  notes: Note[];
  onAdd: (type: ColumnType, content: string) => void;
  onDelete: (type: ColumnType, id: string) => void;
  onCopy: (text: string) => void;
  bgColor: string;
  accentColor: string;
  buttonColor: string;
}

const Column: React.FC<ColumnProps> = ({
  title,
  subtitle,
  type,
  notes,
  onAdd,
  onDelete,
  onCopy,
  bgColor,
  accentColor,
  buttonColor
}) => {
  const [inputText, setInputText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onAdd(type, inputText);
    setInputText('');
  };

  return (
    <div className={`flex flex-col rounded-3xl p-6 ${bgColor} border border-slate-200/60 shadow-sm min-h-[600px]`}>
      <div className="mb-6">
        <h2 className={`text-2xl font-bold ${accentColor} mb-1 flex items-center gap-2`}>
          {title}
          <span className="text-xs font-normal bg-white/80 border border-slate-200 px-2 py-0.5 rounded-full text-slate-500">
            {notes.length}
          </span>
        </h2>
        <p className="text-slate-500 text-sm">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} className="mb-8 space-y-3">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Add a new ${type === ColumnType.MARKETING ? 'marketing hook' : 'comment template'}...`}
          className="w-full rounded-xl border-slate-200 shadow-sm focus:ring-2 focus:ring-opacity-50 focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px] p-4 text-sm resize-none bg-white transition-all outline-none"
        />
        <button
          type="submit"
          disabled={!inputText.trim()}
          className={`w-full py-3 px-4 rounded-xl text-white font-semibold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${buttonColor}`}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          Add Note
        </button>
      </form>

      <div className="space-y-4 overflow-y-auto custom-scrollbar flex-1 pr-1">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400 opacity-60">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-sm">No notes here yet.</p>
          </div>
        ) : (
          notes.map((note) => (
            <NoteCard
              key={note.id}
              note={note}
              onDelete={() => onDelete(type, note.id)}
              onCopy={() => onCopy(note.content)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Column;
