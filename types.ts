export interface HourlyForecast {
  time: string;
  temp: number;
  condition: string;
  chanceOfRain?: number;
}

export interface DailyForecast {
  day: string;
  maxTemp: number;
  minTemp: number;
  condition: string;
  description: string;
}

export interface CurrentWeather {
  location: string;
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: string;
  feelsLike: number;
  uvIndex?: number;
  aqi?: number;
}

export interface AIInsight {
  summary: string;
  clothingRecommendation: string;
  activitySuggestion: string;
}

export interface WeatherData {
  current: CurrentWeather;
  hourly: HourlyForecast[];
  daily: DailyForecast[];
  insight: AIInsight;
  sources?: Array<{ title: string; uri: string }>;
}

export interface SearchState {
  query: string;
  loading: boolean;
  error: string | null;
  data: WeatherData | null;
}