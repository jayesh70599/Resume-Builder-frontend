import React from 'react';

function Education({ data, onChange, onAdd, onRemove }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Education</h2>
      {data.map((item, index) => (
        <div key={index} className="space-y-4 border-t border-gray-200 pt-4 mt-4 first:border-t-0 first:pt-0 first:mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="school"
              placeholder="School or University"
              value={item.school}
              onChange={(e) => onChange(e, index)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="degree"
              placeholder="Degree"
              value={item.degree}
              onChange={(e) => onChange(e, index)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="startDate"
              placeholder="Start Date"
              value={item.startDate}
              onChange={(e) => onChange(e, index)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="endDate"
              placeholder="End Date"
              value={item.endDate}
              onChange={(e) => onChange(e, index)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
          </div>
           {data.length > 1 && (
             <button 
              type="button" 
              onClick={() => onRemove(index)}
              className="px-4 py-2 bg-red-500 text-white font-semibold rounded-md hover:bg-red-600 transition-colors"
             >
                Remove
             </button>
          )}
        </div>
      ))}
      <button 
        type="button" 
        onClick={onAdd}
        className="mt-4 px-4 py-2 bg-gray-800 text-white font-semibold rounded-md hover:bg-gray-900 transition-colors"
      >
        Add Education
      </button>
    </div>
  );
}

export default Education;