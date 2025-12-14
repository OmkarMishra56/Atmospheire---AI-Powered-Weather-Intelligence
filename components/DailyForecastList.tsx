import React from 'react';
import { DailyForecast } from '../types';
import { WeatherIcon } from './Icons';

interface DailyForecastListProps {
  data: DailyForecast[];
}

export const DailyForecastList: React.FC<DailyForecastListProps> = ({ data }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-md border border-white/5 rounded-3xl p-6 h-full">
      <h3 className="text-lg font-semibold text-slate-200 mb-4">5-Day Forecast</h3>
      <div className="space-y-4">
        {data.map((day, idx) => (
          <div key={idx} className="flex items-center justify-between p-3 hover:bg-white/5 rounded-xl transition-colors">
            <div className="flex items-center gap-4 w-1/3">
              <div className="bg-slate-700/50 p-2 rounded-full">
                 <WeatherIcon condition={day.condition} className="w-6 h-6" />
              </div>
              <div>
                <p className="font-medium text-slate-200">{day.day}</p>
                <p className="text-xs text-slate-400 capitalize truncate max-w-[100px]">{day.condition}</p>
              </div>
            </div>
            
            <div className="flex-1 px-4 hidden sm:block">
              <p className="text-xs text-slate-500 truncate">{day.description}</p>
            </div>

            <div className="flex items-center gap-4 text-right w-1/4 justify-end">
              <span className="font-bold text-slate-200">{Math.round(day.maxTemp)}°</span>
              <span className="text-slate-500 font-medium">{Math.round(day.minTemp)}°</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
