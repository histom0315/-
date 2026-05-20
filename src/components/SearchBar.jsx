import { useState } from 'react';

export const SearchBar = ({ onSearch }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim()) {
      onSearch(city.trim());
      setCity('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md mx-auto mb-8">
      <input
        type="text"
        placeholder="도시 이름 검색 (예: Seoul, Tokyo)"
        className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-400 bg-white/80 backdrop-blur-sm"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button 
        type="submit"
        className="px-6 py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition shadow-sm font-medium"
      >
        검색
      </button>
    </form>
  );
};
