import { useWeather } from './hooks/useWeather';
import { getRecommendation } from './utils/recommendation';
import { WeatherCard } from './components/WeatherCard';
import { PerfumeCard } from './components/PerfumeCard';
import { Spinner } from './components/Spinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { SearchBar } from './components/SearchBar';
import { useEffect, useState } from 'react';

function App() {
  const { weather, loading, error, fetchWeatherByCity } = useWeather();
  const [themeClass, setThemeClass] = useState('weather-default');

  useEffect(() => {
    if (weather) {
      const condition = weather.condition.toLowerCase();
      if (condition.includes('clear')) {
        setThemeClass('weather-clear');
      } else if (condition.includes('cloud')) {
        setThemeClass('weather-clouds');
      } else if (condition.includes('rain') || condition.includes('drizzle')) {
        setThemeClass('weather-rain');
      } else if (condition.includes('snow')) {
        setThemeClass('weather-snow');
      } else {
        setThemeClass('weather-default');
      }
    }
  }, [weather]);

  const recommendation = getRecommendation(weather);

  useEffect(() => {
    document.body.className = themeClass;
  }, [themeClass]);

  return (
    <div className={`min-h-screen py-12 px-4 transition-colors duration-500 ease-in-out`}>
      <div className="max-w-3xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
            Scent of the Day
          </h1>
          <p className="text-lg text-slate-600 font-medium">
            오늘의 날씨에 완벽하게 어울리는 향수를 찾아보세요.
          </p>
        </header>

        <SearchBar onSearch={fetchWeatherByCity} />

        {loading && <Spinner />}
        
        {error && !loading && <ErrorDisplay message={error} />}

        {!loading && !error && weather && (
          <div className="space-y-6 flex flex-col items-center animate-fade-in-up">
            <WeatherCard weather={weather} />
            <PerfumeCard recommendation={recommendation} />
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
