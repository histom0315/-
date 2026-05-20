import { useState, useEffect, useCallback } from 'react';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const useWeather = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeatherByCoords = async (lat, lon) => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${BASE_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=kr`);
      if (!res.ok) throw new Error('날씨 정보를 불러오지 못했습니다.');
      const data = await fetch(res.url).then(r => r.json());
      
      setWeather({
        temp: data.main.temp,
        humidity: data.main.humidity,
        condition: data.weather[0].main,
        description: data.weather[0].description,
        city: data.name
      });
    } catch (err) {
      setError(err.message || '네트워크 에러가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const fetchWeatherByCity = async (city) => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${BASE_URL}?q=${city}&appid=${API_KEY}&units=metric&lang=kr`);
      if (!res.ok) throw new Error('해당 도시의 날씨 정보를 불러오지 못했습니다.');
      const data = await fetch(res.url).then(r => r.json());
      
      setWeather({
        temp: data.main.temp,
        humidity: data.main.humidity,
        condition: data.weather[0].main,
        description: data.weather[0].description,
        city: data.name
      });
    } catch (err) {
      setError(err.message || '네트워크 에러가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const initGeolocation = useCallback(() => {
    setLoading(true);
    if (!navigator.geolocation) {
      // Fallback to Seoul
      fetchWeatherByCity('Seoul');
    } else {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
        },
        (err) => {
          console.warn('Geolocation error:', err.message);
          // Fallback to Seoul if permission denied or error
          fetchWeatherByCity('Seoul');
        },
        { timeout: 10000 }
      );
    }
  }, []);

  useEffect(() => {
    if (API_KEY) {
      initGeolocation();
    } else {
      setError('API 키가 설정되지 않았습니다.');
      setLoading(false);
    }
  }, [initGeolocation]);

  return { weather, loading, error, fetchWeatherByCity };
};
