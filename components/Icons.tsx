import React from 'react';
import { 
  Cloud, 
  CloudDrizzle, 
  CloudFog, 
  CloudLightning, 
  CloudRain, 
  CloudSnow, 
  CloudSun, 
  Moon, 
  Sun, 
  Wind,
  Thermometer,
  Droplets,
  Umbrella,
  Activity,
  AlertTriangle
} from 'lucide-react';

interface WeatherIconProps {
  condition: string;
  className?: string;
  isNight?: boolean;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ condition, className = "w-6 h-6", isNight = false }) => {
  const lowerCondition = condition.toLowerCase();

  if (lowerCondition.includes('thunder') || lowerCondition.includes('storm')) {
    return <CloudLightning className={`${className} text-yellow-400`} />;
  }
  if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) {
    return <CloudRain className={`${className} text-blue-400`} />;
  }
  if (lowerCondition.includes('snow') || lowerCondition.includes('ice') || lowerCondition.includes('flurry')) {
    return <CloudSnow className={`${className} text-white`} />;
  }
  if (lowerCondition.includes('fog') || lowerCondition.includes('mist')) {
    return <CloudFog className={`${className} text-gray-400`} />;
  }
  if (lowerCondition.includes('cloud') || lowerCondition.includes('overcast')) {
    return isNight ? <Cloud className={`${className} text-gray-300`} /> : <CloudSun className={`${className} text-gray-200`} />;
  }
  if (lowerCondition.includes('clear') || lowerCondition.includes('sunny')) {
    return isNight ? <Moon className={`${className} text-yellow-200`} /> : <Sun className={`${className} text-yellow-500`} />;
  }

  return <Sun className={`${className} text-yellow-500`} />;
};

export const Icons = {
  Wind,
  Thermometer,
  Droplets,
  Umbrella,
  Activity,
  AlertTriangle
};