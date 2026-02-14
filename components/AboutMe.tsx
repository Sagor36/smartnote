
import React from 'react';

const AboutMe: React.FC = () => {
  return (
    <div className="flex flex-col rounded-3xl p-10 bg-white border border-slate-200 shadow-sm items-center text-center max-w-4xl mx-auto">
      <div className="w-full mb-8">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Developer <span className="text-indigo-600 italic">BY Sagor</span>
        </h2>
        <div className="h-1.5 w-24 bg-indigo-600 mx-auto mt-2 rounded-full"></div>
      </div>

      <div className="relative mb-8 group">
        <div className="w-56 h-56 rounded-full overflow-hidden border-8 border-white shadow-2xl transition-transform duration-500 group-hover:scale-105">
          <img 
            src="https://i.ibb.co/zHG8bhvQ/image.png" 
            alt="Sagor Ahmed" 
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Sagor+Ahmed&background=4f46e5&color=fff&size=300';
            }}
          />
        </div>
        <div className="absolute bottom-4 right-4 bg-green-500 w-8 h-8 rounded-full border-4 border-white shadow-lg animate-pulse"></div>
      </div>

      <div className="space-y-6 max-w-2xl">
        <h3 className="text-2xl font-bold text-slate-800">Sagor Ahmed</h3>
        
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          <span className="px-4 py-1.5 bg-indigo-50 text-indigo-700 text-sm font-bold rounded-full border border-indigo-100 shadow-sm">YouTube SEO Expert</span>
          <span className="px-4 py-1.5 bg-blue-50 text-blue-700 text-sm font-bold rounded-full border border-blue-100 shadow-sm">Facebook Marketing</span>
          <span className="px-4 py-1.5 bg-purple-50 text-purple-700 text-sm font-bold rounded-full border border-purple-100 shadow-sm">Growth Strategist</span>
        </div>
        
        <div className="space-y-4">
          <p className="text-slate-600 leading-relaxed text-lg">
            I am <span className="text-indigo-600 font-bold">Sagor Ahmed</span>, a passionate digital marketer specializing in 
            <span className="font-semibold text-slate-900"> YouTube SEO</span> and 
            <span className="font-semibold text-slate-900"> Facebook marketing</span>. 
          </p>
          <p className="text-slate-600 leading-relaxed text-lg">
            I help creators and brands grow organically through proper keyword research, 
            content optimization, and smart growth strategies. My goal is to make sure your content reaches 
            the right audience and achieves real, measurable results.
          </p>
        </div>
      </div>

      <div className="mt-10 pt-10 border-t border-slate-100 w-full flex justify-center gap-12">
        <div className="flex flex-col items-center">
          <span className="text-2xl font-black text-indigo-600">100%</span>
          <span className="text-xs uppercase text-slate-400 font-bold tracking-widest">Organic Results</span>
        </div>
        <div className="w-px h-12 bg-slate-200"></div>
        <div className="flex flex-col items-center">
          <span className="text-2xl font-black text-indigo-600">SEO</span>
          <span className="text-xs uppercase text-slate-400 font-bold tracking-widest">Strategist</span>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
