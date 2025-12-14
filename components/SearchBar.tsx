import React, { useState } from 'react';
import { Search, MapPin, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSearch(input);
    }
  };

  const handleLocationClick = () => {
    if (isLoading) return;
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const coords = `${latitude}, ${longitude}`;
          setInput(coords);
          onSearch(coords);
        },
        (error) => {
          alert('Unable to retrieve your location');
          console.error(error);
        }
      );
    } else {
      alert('Geolocation is not supported by your browser');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto mb-8">
      <div 
        className={`
          relative flex items-center transition-all duration-300 rounded-full overflow-hidden
          ${isLoading 
            ? 'ring-1 ring-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)] bg-slate-800' 
            : 'bg-slate-800/80 backdrop-blur-sm shadow-lg hover:shadow-xl focus-within:ring-2 focus-within:ring-blue-500'
          }
          border border-slate-700
        `}
      >
        <div className="absolute left-4 transition-transform duration-300 z-10">
           {isLoading ? (
             <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
           ) : (
             <Search className="w-5 h-5 text-slate-400" />
           )}
        </div>

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={isLoading ? "Analyzing atmospheric data..." : "Search city or coordinates..."}
          className={`
            w-full bg-transparent text-white placeholder-slate-400 rounded-full py-4 pl-12 pr-36 sm:pr-48 outline-none
            transition-all duration-300 z-10
            ${isLoading ? 'opacity-70 cursor-wait' : ''}
          `}
          disabled={isLoading}
        />
        
        <div className="absolute right-2 flex items-center gap-1 sm:gap-2 z-10">
          {!isLoading && (
            <button
              type="button"
              onClick={handleLocationClick}
              className="p-2 hover:bg-slate-700 rounded-full text-slate-400 hover:text-blue-400 transition-colors"
              title="Use my location"
            >
              <MapPin className="w-5 h-5" />
            </button>
          )}
          
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className={`
              px-4 sm:px-6 py-2 rounded-full font-medium transition-all duration-300 flex items-center gap-2
              ${isLoading 
                ? 'bg-blue-600/10 text-blue-400 cursor-not-allowed border border-blue-500/20' 
                : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
              }
            `}
          >
            {isLoading ? 'Scanning' : 'Search'}
          </button>
        </div>
        
        
        {isLoading && (
          <div className="absolute bottom-0 left-0 h-[2px] w-full bg-slate-700/30">
            <div className="h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent w-1/2 animate-[loading_1.5s_ease-in-out_infinite]"></div>
          </div>
        )}
      </div>
      
      {isLoading && (
         <style>{`
           @keyframes loading {
             0% { transform: translateX(-100%); }
             100% { transform: translateX(200%); }
           }
         `}</style>
      )}
    </form>
  );
};
