import React from 'react';

function Skills({ data, onChange, onAdd, onRemove }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Skills</h2>
      <div className="flex flex-wrap gap-4">
        {data.map((skill, index) => (
          <div key={index} className="flex items-center gap-2">
            <input
              type="text"
              placeholder="e.g., JavaScript"
              value={skill}
              onChange={(e) => onChange(e, index)}
              className="p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <button 
              type="button" 
              onClick={() => onRemove(index)}
              className="px-3 py-3 bg-red-500 text-white font-bold rounded-md hover:bg-red-600 transition-colors"
            >
              X
            </button>
          </div>
        ))}
      </div>
      <button 
        type="button" 
        onClick={onAdd}
        className="mt-4 px-4 py-2 bg-gray-800 text-white font-semibold rounded-md hover:bg-gray-900 transition-colors"
      >
        Add Skill
      </button>
    </div>
  );
}

export default Skills;