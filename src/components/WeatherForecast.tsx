import React, { useEffect, useState } from 'react';
import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSnow, Sun, CloudDrizzle } from 'lucide-react';

interface WeatherForecastProps {
  latitude: number;
  longitude: number;
}

interface DailyWeather {
  time: string[];
  weather_code: number[];
  temperature_2m_max: number[];
  temperature_2m_min: number[];
}

interface WeatherResponse {
  daily: DailyWeather;
}

const getWeatherIcon = (code: number, className: string = "w-6 h-6") => {
  // WMO Weather interpretation codes (WW)
  // 0: Clear sky
  // 1, 2, 3: Mainly clear, partly cloudy, and overcast
  // 45, 48: Fog and depositing rime fog
  // 51, 53, 55: Drizzle: Light, moderate, and dense intensity
  // 56, 57: Freezing Drizzle: Light and dense intensity
  // 61, 63, 65: Rain: Slight, moderate and heavy intensity
  // 66, 67: Freezing Rain: Light and heavy intensity
  // 71, 73, 75: Snow fall: Slight, moderate, and heavy intensity
  // 77: Snow grains
  // 80, 81, 82: Rain showers: Slight, moderate, and violent
  // 85, 86: Snow showers slight and heavy
  // 95: Thunderstorm: Slight or moderate
  // 96, 99: Thunderstorm with slight and heavy hail
  
  if (code === 0) return <Sun className={`${className} text-yellow-500`} />;
  if (code >= 1 && code <= 3) return <Cloud className={`${className} text-gray-400`} />;
  if (code === 45 || code === 48) return <CloudFog className={`${className} text-gray-400`} />;
  if ((code >= 51 && code <= 57) || code === 80 || code === 81 || code === 82) return <CloudDrizzle className={`${className} text-blue-400`} />;
  if ((code >= 61 && code <= 67) || code === 80 || code === 81 || code === 82) return <CloudRain className={`${className} text-blue-500`} />;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return <CloudSnow className={`${className} text-blue-200`} />;
  if (code >= 95 && code <= 99) return <CloudLightning className={`${className} text-yellow-600`} />;
  return <Sun className={className} />;
};

export function WeatherForecast({ latitude, longitude }: WeatherForecastProps) {
  const [data, setData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true);
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`);
        if (!res.ok) throw new Error('Weather fetch failed');
        const json = await res.json();
        setData(json);
      } catch (err) {
        console.error(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [latitude, longitude]);

  if (loading) {
    return <div className="animate-pulse bg-app-surface border border-app-border rounded-xl p-4 h-24"></div>;
  }

  if (error || !data || !data.daily) {
    return null;
  }

  return (
    <div className="bg-app-surface border border-app-border rounded-xl p-4 shadow-sm">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-app-text-muted mb-3">Prognoza pogody (5 dni)</h3>
      <div className="flex justify-between items-center overflow-x-auto gap-4 pb-2 snap-x">
        {data.daily.time.map((dateStr, i) => {
           const date = new Date(dateStr);
           const dayName = date.toLocaleDateString('pl-PL', { weekday: 'short' });
           const dayMonth = date.toLocaleDateString('pl-PL', { day: 'numeric', month: 'numeric' });
           
           return (
             <div key={dateStr} className="flex flex-col items-center flex-shrink-0 snap-center min-w-[50px]">
               <div className="text-[10px] text-app-text-muted uppercase font-medium">{dayName}</div>
               <div className="text-[10px] text-app-text-muted mb-1">{dayMonth}</div>
               {getWeatherIcon(data.daily.weather_code[i])}
               <div className="mt-1 flex gap-1.5 text-xs font-bold">
                 <span className="text-app-text">{Math.round(data.daily.temperature_2m_max[i])}°</span>
               </div>
               <div className="text-[10px] text-app-text-muted">
                 {Math.round(data.daily.temperature_2m_min[i])}°
               </div>
             </div>
           );
        })}
      </div>
    </div>
  );
}
