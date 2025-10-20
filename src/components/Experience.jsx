import React from 'react';

function Experience({ data, onChange, onAdd, onRemove, onImprove }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Work Experience</h2>
      {data.map((item, index) => (
        <div key={index} className="space-y-4 border-t border-gray-200 pt-4 mt-4 first:border-t-0 first:pt-0 first:mt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              name="title"
              placeholder="Job Title"
              value={item.title}
              onChange={(e) => onChange(e, index)}
              className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={item.company}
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
          <textarea
            name="description"
            placeholder="Job Description and Achievements"
            value={item.description}
            onChange={(e) => onChange(e, index)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 h-32"
          />
          <div className="flex items-center space-x-2">
            <button 
              type="button" 
              className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition-colors"
              onClick={() => onImprove(item.description, index)}
            >
              Improve with AI ✨
            </button>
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
        </div>
      ))}
      <button 
        type="button" 
        onClick={onAdd}
        className="mt-4 px-4 py-2 bg-gray-800 text-white font-semibold rounded-md hover:bg-gray-900 transition-colors"
      >
        Add Experience
      </button>
    </div>
  );
}

export default Experience;