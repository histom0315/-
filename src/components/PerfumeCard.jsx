export const PerfumeCard = ({ recommendation }) => {
  if (!recommendation) return null;

  return (
    <div className="bg-white/80 backdrop-blur-lg rounded-3xl p-8 shadow-sm border border-white/50 w-full">
      <div className="mb-8 text-center">
        <p className="text-sm font-semibold text-slate-400 tracking-widest uppercase mb-2">Recommended Note</p>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">{recommendation.title}</h3>
        <p className="text-slate-600 leading-relaxed max-w-lg mx-auto">{recommendation.description}</p>
      </div>

      <div className="space-y-4">
        {recommendation.examples.map((perfume, idx) => (
          <div key={idx} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="mb-2 sm:mb-0">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{perfume.brand}</p>
              <p className="text-lg font-medium text-slate-800">{perfume.name}</p>
            </div>
            <button className="px-5 py-2 text-sm font-medium bg-slate-900 text-white rounded-full hover:bg-slate-700 transition-colors">
              자세히 보기
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
