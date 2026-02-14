
import React from 'react';

const Welcome: React.FC = () => {
  return (
    <div className="relative overflow-hidden py-12 px-6 rounded-3xl bg-white border border-slate-200 shadow-sm mb-12 animate-fade-in-up">
      {/* Decorative Floating Shapes */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-100 rounded-full blur-3xl opacity-50 animate-float"></div>
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-purple-100 rounded-full blur-3xl opacity-50 animate-float" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10 text-center max-w-3xl mx-auto space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 font-bold text-xs uppercase tracking-widest animate-fade-in-up delay-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
          </span>
          Welcome To SagorStream
        </div>
        
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight animate-fade-in-up delay-200">
          Streamline Your <br />
          <span className="animate-gradient-text">Marketing Outreach</span>
        </h1>
        
        <p className="text-slate-600 text-lg md:text-xl leading-relaxed animate-fade-in-up delay-300">
          The all-in-one dashboard designed for creators and digital marketers. 
          Manage your high-converting marketing messages and engagement templates 
          with professional efficiency.
        </p>

        <div className="pt-4 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <div className="flex flex-wrap justify-center gap-6 text-sm font-semibold text-slate-400">
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Fast Copy
            </span>
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Local Persistence
            </span>
            <span className="flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Mobile Ready
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
