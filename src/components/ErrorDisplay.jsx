export const ErrorDisplay = ({ message }) => (
  <div className="bg-red-50 text-red-600 p-6 rounded-2xl shadow-sm max-w-md mx-auto text-center border border-red-100">
    <svg className="w-12 h-12 mx-auto mb-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
    <h3 className="text-lg font-bold mb-2">오류 발생</h3>
    <p>{message}</p>
  </div>
);
