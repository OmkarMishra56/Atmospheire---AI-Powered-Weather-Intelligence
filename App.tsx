import React, { useState, useEffect } from 'react';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { ForecastChart } from './components/ForecastChart';
import { DailyForecastList } from './components/DailyForecastList';
import { AIInsights } from './components/AIInsights';
import { SkeletonLoader } from './components/SkeletonLoader';
import { fetchWeatherWithGemini } from './services/geminiService';
import { WeatherData } from './types';
import { CloudLightning } from 'lucide-react';

const INITIAL_CITY = "New York";

export default function App() {
  const [data, setData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (location: string) => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchWeatherWithGemini(location);
      setData(result);
    } catch (err: any) {
      setError(err.message || "Something went wrong fetching the weather.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleSearch(INITIAL_CITY);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 p-4 md:p-8 selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto space-y-8">
        
        
        <div className="flex flex-col items-center justify-center pt-8 pb-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
              <CloudLightning className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              Atmospheire
            </h1>
          </div>
          <p className="text-slate-400">AI-Powered Weather Intelligence</p>
        </div>

        
        <SearchBar onSearch={handleSearch} isLoading={loading} />

        
        {error && !loading && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-xl text-center max-w-2xl mx-auto animate-in fade-in slide-in-from-top-2">
            {error}
          </div>
        )}

        
        {loading ? (
          <SkeletonLoader />
        ) : data ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <CurrentWeatherCard data={data.current} />
                <div className="bg-slate-800/30 border border-white/5 rounded-3xl p-6 backdrop-blur-sm">
                   <ForecastChart data={data.hourly} />
                </div>
              </div>
              <div className="lg:col-span-1 h-full">
                <DailyForecastList data={data.daily} />
              </div>
            </div>

            
            <AIInsights insight={data.insight} />

            
            {data.sources && data.sources.length > 0 && (
              <div className="mt-8 pt-6 border-t border-slate-800">
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-3">Verified Sources</p>
                <div className="flex flex-wrap gap-2">
                  {data.sources.map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300 bg-blue-900/20 px-3 py-1 rounded-full border border-blue-500/20 transition-colors truncate max-w-[200px]"
                    >
                      {source.title}
                    </a>
                  ))}
                </div>
              </div>
            )}
            
          </div>
        ) : !error && (
          <div className="text-center text-slate-500 py-20">
            Search for a city to see the forecast.
          </div>
        )}

      </div>
    </div>
  );
}