
import React, { useEffect, useState } from 'react';

interface SplashScreenProps {
  onFinish: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onFinish, 800); // Wait for exit animation to complete
    }, 4000);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center bg-slate-900 transition-all duration-700 ease-in-out ${isExiting ? 'translate-y-[-100%] opacity-0' : 'translate-y-0 opacity-100'}`}>
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] animate-float"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[100px] animate-float" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative z-10 text-center space-y-8 px-6">
        <div className="space-y-4">
          <div className="splash-reveal opacity-0">
            <h1 className="text-4xl md:text-7xl font-black text-white tracking-tighter splash-glow">
              WELCOME TO <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400">SAGOR TEAM X</span>
            </h1>
          </div>
          
          <div className="splash-reveal opacity-0 delay-500 h-1 w-24 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto rounded-full"></div>
        </div>

        <div className="splash-reveal opacity-0 delay-700">
          <p className="text-xl md:text-2xl font-medium text-slate-400 italic">
            Developer By <span className="text-white font-bold not-italic">Sagor</span>
          </p>
        </div>

        {/* Loading Bar */}
        <div className="w-48 h-1 bg-slate-800 rounded-full mx-auto overflow-hidden splash-reveal opacity-0 delay-700">
          <div className="h-full bg-indigo-500 animate-[bgGradient_2s_linear_infinite]" style={{ width: '100%', backgroundSize: '200% 100%' }}></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;