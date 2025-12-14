import React from 'react';
import { AIInsight } from '../types';
import { Sparkles, Shirt, Bike } from 'lucide-react';

interface AIInsightsProps {
  insight: AIInsight;
}

export const AIInsights: React.FC<AIInsightsProps> = ({ insight }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      <div className="bg-purple-900/20 border border-purple-500/30 p-5 rounded-2xl">
        <div className="flex items-center gap-2 mb-3 text-purple-300">
          <Sparkles className="w-5 h-5" />
          <h4 className="font-semibold">AI Summary</h4>
        </div>
        <p className="text-sm text-purple-100/80 leading-relaxed">
          {insight.summary}
        </p>
      </div>

      <div className="bg-blue-900/20 border border-blue-500/30 p-5 rounded-2xl">
        <div className="flex items-center gap-2 mb-3 text-blue-300">
          <Shirt className="w-5 h-5" />
          <h4 className="font-semibold">Wear Check</h4>
        </div>
        <p className="text-sm text-blue-100/80 leading-relaxed">
          {insight.clothingRecommendation}
        </p>
      </div>

      <div className="bg-emerald-900/20 border border-emerald-500/30 p-5 rounded-2xl">
        <div className="flex items-center gap-2 mb-3 text-emerald-300">
          <Bike className="w-5 h-5" />
          <h4 className="font-semibold">Activity</h4>
        </div>
        <p className="text-sm text-emerald-100/80 leading-relaxed">
          {insight.activitySuggestion}
        </p>
      </div>
    </div>
  );
};
