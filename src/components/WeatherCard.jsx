export const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="bg-white/60 backdrop-blur-md rounded-3xl p-8 shadow-sm border border-white/50 text-center flex flex-col items-center">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">{weather.city}</h2>
      <div className="flex items-center justify-center space-x-6 my-4">
        <div className="text-6xl font-light text-slate-900">{Math.round(weather.temp)}°</div>
        <div className="text-left">
          <p className="text-lg font-medium text-slate-700 capitalize">{weather.description}</p>
          <p className="text-slate-500">습도 {weather.humidity}%</p>
        </div>
      </div>
    </div>
  );
};
