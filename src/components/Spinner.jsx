export const Spinner = () => (
  <div className="flex flex-col items-center justify-center space-y-4 py-12">
    <div className="w-12 h-12 border-4 border-slate-300 border-t-slate-800 rounded-full animate-spin"></div>
    <p className="text-slate-600 font-medium">날씨 정보를 가져오는 중...</p>
  </div>
);
