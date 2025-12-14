import React from 'react';

export const SkeletonLoader = () => {
  return (
    <div className="w-full space-y-6 animate-pulse">
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        
        <div className="lg:col-span-2 space-y-6">
          
          
          <div className="relative overflow-hidden bg-slate-800/50 border border-white/5 rounded-3xl p-8 h-[380px]">
            
            <div className="absolute top-0 right-0 p-8 opacity-10">
               <div className="w-48 h-48 bg-slate-400 rounded-full"></div>
            </div>

            
            <div className="space-y-3 mb-10 relative z-10">
              <div className="h-8 w-64 bg-slate-700 rounded-lg"></div>
              <div className="h-6 w-40 bg-slate-700/50 rounded-lg"></div>
            </div>

            
            <div className="flex items-center mt-8 relative z-10">
              <div className="h-24 w-32 bg-slate-700 rounded-xl"></div>
              <div className="ml-6 space-y-2">
                 <div className="h-8 w-32 bg-slate-700/60 rounded-lg"></div>
                 <div className="h-6 w-24 bg-slate-700/40 rounded-lg"></div>
              </div>
            </div>

            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 relative z-10">
              <div className="h-16 bg-slate-700/20 rounded-2xl"></div>
              <div className="h-16 bg-slate-700/20 rounded-2xl"></div>
              <div className="h-16 bg-slate-700/20 rounded-2xl"></div>
              <div className="h-16 bg-slate-700/20 rounded-2xl"></div>
            </div>
          </div>

          
          <div className="bg-slate-800/30 border border-white/5 rounded-3xl p-6 h-[300px] flex flex-col justify-end">
            <div className="h-6 w-48 bg-slate-700/50 rounded mb-auto"></div>
            <div className="w-full h-48 bg-slate-700/20 rounded-xl"></div>
          </div>

        </div>

        
        <div className="lg:col-span-1 h-full">
          <div className="bg-slate-800/50 border border-white/5 rounded-3xl p-6 h-full min-h-[500px]">
             <div className="h-7 w-40 bg-slate-700 rounded mb-6"></div>
             <div className="space-y-4">
               {[1, 2, 3, 4, 5].map((i) => (
                 <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-700 rounded-full"></div>
                      <div className="space-y-2">
                        <div className="h-4 w-16 bg-slate-700 rounded"></div>
                        <div className="h-3 w-12 bg-slate-700/50 rounded"></div>
                      </div>
                    </div>
                    <div className="h-8 w-16 bg-slate-700/30 rounded"></div>
                 </div>
               ))}
             </div>
          </div>
        </div>
      </div>

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-slate-800/30 border border-white/5 p-5 rounded-2xl h-40">
             <div className="flex items-center gap-3 mb-4">
               <div className="w-6 h-6 bg-slate-700 rounded-full"></div>
               <div className="h-5 w-24 bg-slate-700 rounded"></div>
             </div>
             <div className="space-y-2">
               <div className="h-3 w-full bg-slate-700/30 rounded"></div>
               <div className="h-3 w-5/6 bg-slate-700/30 rounded"></div>
               <div className="h-3 w-4/6 bg-slate-700/30 rounded"></div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};