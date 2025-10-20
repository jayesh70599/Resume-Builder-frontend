import React from 'react';

// Receive onDownloadPdf as a prop
function Sidebar({ activeSection, setActiveSection, onDownloadPdf }) {
  const sections = [
    { key: 'personalInfo', label: 'Personal Info' },
    { key: 'summary', label: 'Summary' },
    { key: 'experience', label: 'Experience' },
    { key: 'projects', label: 'Projects' },
    { key: 'education', label: 'Education' },
    { key: 'skills', label: 'Skills' },
    { key: 'certifications', label: 'Certifications' },
  ];

  return (
    // Use flexbox to push the button to the bottom
    <div className="bg-white p-6 rounded-lg shadow-md h-full flex flex-col">
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-6">Resume Sections</h2>
        <nav>
          <ul>
            {sections.map((section) => (
              <li key={section.key} className="mb-2">
                <button
                  onClick={() => setActiveSection(section.key)}
                  className={`w-full text-left px-4 py-2 rounded-md transition-colors text-gray-700 ${
                    activeSection === section.key
                      ? 'bg-blue-100 text-blue-600 font-bold'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {section.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Add the button at the end, mt-auto pushes it to the bottom */}
      <div className="mt-auto pt-6">
        <button 
          onClick={onDownloadPdf}
          className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-all transform hover:scale-105"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}

export default Sidebar;