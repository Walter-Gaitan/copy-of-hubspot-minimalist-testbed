
import React from 'react';

const App: React.FC = () => {
  const handleTestClick = () => {
    console.log('HubSpot test button clicked');
    alert('Tracking interaction triggered');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <h1 className="text-2xl font-bold tracking-tight text-gray-800">
          HubSpot Integration Test
        </h1>
        <p className="text-gray-500 text-sm">
          Script ID: <code className="bg-gray-100 px-1 rounded">50759355</code> is loaded in the head.
        </p>
        <div className="p-8 border-2 border-dashed border-gray-200 rounded-2xl">
          <button 
            onClick={handleTestClick}
            className="w-full py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm active:scale-95"
          >
            Track Conversion Event
          </button>
        </div>
        <footer className="text-[10px] text-gray-400 uppercase tracking-widest pt-8">
          Minimalist Mode Active
        </footer>
      </div>
    </div>
  );
};

export default App;
