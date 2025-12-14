import React from 'react';
import { CurrentWeather } from '../types';
import { WeatherIcon, Icons } from './Icons';

interface CurrentWeatherCardProps {
  data: CurrentWeather;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({ data }) => {
  
  const isNight = data.condition.toLowerCase().includes('night');

  const getAqiConfig = (aqi?: number) => {
    if (aqi === undefined) return { color: 'text-slate-400', bg: 'bg-slate-400', Icon: Icons.Activity };
    if (aqi <= 50) return { color: 'text-emerald-400', bg: 'bg-emerald-400', Icon: Icons.Activity };
    if (aqi <= 100) return { color: 'text-yellow-400', bg: 'bg-yellow-400', Icon: Icons.Activity };
    if (aqi <= 150) return { color: 'text-orange-400', bg: 'bg-orange-400', Icon: Icons.AlertTriangle }; 
    return { color: 'text-red-500', bg: 'bg-red-500', Icon: Icons.AlertTriangle }; 
  };

  const aqiConfig = getAqiConfig(data.aqi);
  const AqiIcon = aqiConfig.Icon;

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600/20 to-indigo-900/40 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl text-white">
      <div className="absolute top-0 right-0 p-8 opacity-20 pointer-events-none">
        <WeatherIcon condition={data.condition} className="w-48 h-48" isNight={isNight} />
      </div>

      <div className="relative z-10">
        <div className="flex flex-col">
          <h2 className="text-3xl font-bold tracking-tight">{data.location}</h2>
          <span className="text-blue-200 text-lg font-medium mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
        </div>

        <div className="flex items-center mt-8">
          <span className="text-8xl font-thin tracking-tighter">{Math.round(data.temp)}°</span>
          <div className="ml-6 flex flex-col justify-center">
             <div className="text-2xl font-medium capitalize text-blue-100">{data.condition}</div>
             <div className="text-blue-300">Feels like {Math.round(data.feelsLike)}°</div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 bg-black/20 p-4 rounded-2xl border border-white/5">
          <div className="flex flex-col items-center">
            <Icons.Droplets className="w-6 h-6 text-blue-400 mb-2" />
            <span className="text-sm text-slate-400">Humidity</span>
            <span className="text-lg font-semibold">{data.humidity}%</span>
          </div>
          <div className="flex flex-col items-center border-l border-white/10">
            <Icons.Wind className="w-6 h-6 text-teal-400 mb-2" />
            <span className="text-sm text-slate-400">Wind</span>
            <span className="text-lg font-semibold">{data.windSpeed}</span>
          </div>
          <div className="flex flex-col items-center border-l border-white/10">
            <Icons.Thermometer className="w-6 h-6 text-orange-400 mb-2" />
            <span className="text-sm text-slate-400">UV Index</span>
            <span className="text-lg font-semibold">{data.uvIndex ?? 'N/A'}</span>
          </div>
          <div className="flex flex-col items-center border-l border-white/10 relative">
            <div className="relative">
              <AqiIcon className={`w-6 h-6 ${aqiConfig.color} mb-2`} />
              
              {data.aqi && data.aqi > 100 && (
                 <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                   <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${aqiConfig.bg} opacity-75`}></span>
                   <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${aqiConfig.bg}`}></span>
                 </span>
              )}
            </div>
            <span className="text-sm text-slate-400">AQI</span>
            <span className={`text-lg font-semibold ${aqiConfig.color}`}>{data.aqi ?? 'N/A'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};