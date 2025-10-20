import React, { useState } from 'react';

function KeywordSuggest({ onSuggest, keywords, isLoading }) {
  const [jobDescription, setJobDescription] = useState('');

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">ATS Keyword Suggester</h2>
      <p className="text-gray-600 mb-4">Paste a job description below to get keyword suggestions.</p>
      <textarea
        placeholder="Paste job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 h-40"
      />
      <button
        type="button"
        className="mt-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
        onClick={() => onSuggest(jobDescription)}
        disabled={isLoading}
      >
        {isLoading ? 'Analyzing...' : 'Suggest Keywords ✨'}
      </button>

      {keywords.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-gray-700">Suggested Keywords:</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {keywords.map((keyword, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default KeywordSuggest;