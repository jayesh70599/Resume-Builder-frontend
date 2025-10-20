import React from 'react';

function ResumePreview({ data }) {
  const { personalInfo, summary, experience, education, skills, projects, certifications } = data;

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg h-full max-h-[calc(100vh-4rem)] overflow-y-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-gray-800">{personalInfo.name || 'Your Name'}</h1>
        <p className="text-sm text-gray-600 mt-2">
          {personalInfo.email || 'your.email@example.com'}
          {personalInfo.phone && ` | ${personalInfo.phone}`}
          {personalInfo.address && ` | ${personalInfo.address}`}
        </p>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 border-b-2 border-gray-300 pb-1 mb-2">Summary</h2>
          <p className="text-gray-700 text-sm">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience?.[0]?.title && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 border-b-2 border-gray-300 pb-1 mb-2">Experience</h2>
          {experience.map((exp, index) => (
            <div key={index} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-gray-800">{exp.title || 'Job Title'}</h3>
                <p className="text-xs text-gray-500 font-mono">{exp.startDate} - {exp.endDate}</p>
              </div>
              <p className="text-sm text-gray-600 italic">{exp.company || 'Company Name'}</p>
              <p className="text-gray-700 text-sm mt-1 whitespace-pre-wrap">{exp.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Projects */}
      {projects?.[0]?.name && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 border-b-2 border-gray-300 pb-1 mb-2">Projects</h2>
          {projects.map((proj, index) => (
            <div key={index} className="mb-4">
              <h3 className="font-bold text-gray-800">{proj.name || 'Project Name'}</h3>
              <p className="text-sm text-blue-500 hover:underline">{proj.link}</p>
              <p className="text-gray-700 text-sm mt-1 whitespace-pre-wrap">{proj.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education?.[0]?.school && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 border-b-2 border-gray-300 pb-1 mb-2">Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-gray-800">{edu.school || 'School Name'}</h3>
                <p className="text-xs text-gray-500 font-mono">{edu.startDate} - {edu.endDate}</p>
              </div>
              <p className="text-sm text-gray-600 italic">{edu.degree || 'Degree'}</p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills?.[0] && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 border-b-2 border-gray-300 pb-1 mb-2">Skills</h2>
          <p className="text-gray-700 text-sm">{skills.filter(s => s).join(' | ')}</p>
        </div>
      )}

      {/* Certifications */}
      {certifications?.[0]?.name && (
        <div>
          <h2 className="text-xl font-bold text-blue-700 border-b-2 border-gray-300 pb-1 mb-2">Certifications</h2>
          {certifications.map((cert, index) => (
            <p key={index} className="text-gray-700 text-sm mb-1">{cert.name} - {cert.issuer} ({cert.date})</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default ResumePreview;