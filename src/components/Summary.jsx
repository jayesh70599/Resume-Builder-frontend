import React from 'react';

function Summary({ data, onChange, onImprove }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Professional Summary</h2>
      <textarea
        name="summary"
        placeholder="Write a brief 2-3 sentence summary..."
        value={data}
        onChange={onChange}
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 h-32"
      />
      <button 
        type="button" 
        className="mt-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
        onClick={() => onImprove(data)}
      >
        Improve with AI ✨
      </button>
    </div>
  );
}

export default Summary;