
import React, { useState } from 'react';

interface PasswordLockProps {
  onUnlock: (mode: 'full' | 'guest') => void;
}

const PasswordLock: React.FC<PasswordLockProps> = ({ onUnlock }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'XX') {
      setIsExiting(true);
      setTimeout(() => onUnlock('full'), 600);
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setPassword('');
    }
  };

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(() => onUnlock('guest'), 600);
  };

  return (
    <div className={`fixed inset-0 z-[200] flex items-center justify-center bg-slate-950 transition-all duration-700 ${isExiting ? 'opacity-0 scale-110 blur-2xl' : 'opacity-100'}`}>
      {/* Animated Background Mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/4 -left-1/4 w-full h-full bg-indigo-500/10 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-full h-full bg-purple-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className={`relative z-10 w-full max-w-md p-8 text-center space-y-10 animate-fade-in-up ${error ? 'animate-shake' : ''}`}>
        <div className="space-y-2">
          <div className="w-24 h-24 bg-indigo-600/20 border border-indigo-500/30 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-indigo-500/20">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight">System Secured</h2>
          <p className="text-slate-400 font-medium">Authentication required for Sagor Team X</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative group">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••"
              autoFocus
              className={`w-full bg-slate-900/40 border-2 ${error ? 'border-red-500/50' : 'border-slate-800 group-focus-within:border-indigo-500/50'} rounded-2xl py-5 px-6 text-center text-white text-3xl font-bold tracking-[0.5em] transition-all outline-none backdrop-blur-2xl shadow-inner`}
            />
          </div>
          
          <div className="flex flex-col gap-6">
            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-5 rounded-2xl transition-all active:scale-95 shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-2 group"
            >
              <span className="text-xl">Unlock Dashboard</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-hover:translate-x-1 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>

            {/* HIGH-LEVEL ANIMATED SKIP BUTTON */}
            <button
              type="button"
              onClick={handleSkip}
              className="relative group w-full overflow-hidden rounded-2xl p-0.5 transition-all hover:scale-105 active:scale-95"
            >
              {/* Animated Gradient Border Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-400 to-transparent opacity-20 animate-[move-gradient_3s_linear_infinite]"></div>
              
              <div className="relative bg-slate-900/80 hover:bg-slate-800/90 backdrop-blur-xl rounded-[14px] py-4 px-6 flex items-center justify-center gap-3 transition-colors border border-white/5 shadow-2xl animate-pulse-glow">
                <span className="text-xl font-black uppercase tracking-[0.2em] bg-clip-text text-transparent bg-gradient-to-r from-slate-200 via-white to-slate-400 group-hover:from-indigo-300 group-hover:to-purple-300 transition-all">
                  Skip to Guest
                </span>
                <div className="flex group-hover:translate-x-2 transition-transform duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>
          </div>
        </form>

        <div className="pt-4 flex items-center justify-center gap-3 opacity-40">
            <div className="h-px w-8 bg-slate-500"></div>
            <p className="text-slate-500 text-xs font-black uppercase tracking-[0.3em]">Encrypted Session</p>
            <div className="h-px w-8 bg-slate-500"></div>
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        @keyframes move-gradient {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 15px rgba(255, 255, 255, 0.05); transform: translateY(0); }
          50% { box-shadow: 0 0 30px rgba(99, 102, 241, 0.2); transform: translateY(-2px); }
        }
        .animate-shake {
          animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
        }
        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default PasswordLock;
