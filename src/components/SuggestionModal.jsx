import React, { useState, useEffect } from 'react';

function SuggestionModal({ isOpen, suggestion, onAccept, onDiscard, onRegenerate }) {
  const [customPrompt, setCustomPrompt] = useState('');

  useEffect(() => {
    if (isOpen) {
      setCustomPrompt('');
    }
  }, [isOpen, suggestion]);

  if (!isOpen) {
    return null;
  }

  const handleRegenerateClick = () => {
    onRegenerate(customPrompt);
  };

  return (
    // Backdrop
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      {/* Modal Container */}
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">AI Suggestion</h2>
        </div>
        
        {/* Scrollable Content Area */}
        <div className="p-6 overflow-y-auto">
          <p className="bg-gray-100 p-4 rounded-md text-gray-700 whitespace-pre-wrap">
            {suggestion}
          </p>
          
          <div className="mt-4">
            <label htmlFor="customPrompt" className="block text-sm font-medium text-gray-700 mb-1">
              Want to change it? (e.g., "make it shorter", "use a more formal tone")
            </label>
            <textarea
              id="customPrompt"
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="Your instructions..."
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 h-20"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-4 p-6 border-t">
          <button
            onClick={onDiscard}
            className="px-6 py-2 bg-gray-200 text-gray-800 font-semibold rounded-md hover:bg-gray-300 transition-colors"
          >
            Discard
          </button>
          <button
            onClick={handleRegenerateClick}
            className="px-6 py-2 bg-yellow-500 text-white font-semibold rounded-md hover:bg-yellow-600 transition-colors"
          >
            Regenerate
          </button>
          <button
            onClick={onAccept}
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}

export default SuggestionModal;