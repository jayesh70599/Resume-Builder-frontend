import React from 'react';
import PersonalInfo from './PersonalInfo';
import Summary from './Summary';
import Experience from './Experience';
import Education from './Education';
import Skills from './Skills';
import Projects from './Projects';
import Certifications from './Certifications';

// We explicitly pull out the props we need and collect the rest into a 'handlers' object.
function ResumeForm({ activeSection, data, ...handlers }) {

  const renderSection = () => {
    switch (activeSection) {
      case 'personalInfo':
        return <PersonalInfo data={data.personalInfo} onChange={handlers.onPersonalInfoChange} />;
      
      case 'summary':
        return (
          <Summary
            data={data.summary}
            onChange={handlers.onSummaryChange}
            onImprove={() => handlers.onImproveText(data.summary, 'summary')}
          />
        );
        
      case 'experience':
        return (
          <Experience
            data={data.experience}
            onChange={(e, i) => handlers.onDynamicChange(e, i, 'experience')}
            onAdd={() => handlers.onAddDynamic('experience', { company: '', title: '', startDate: '', endDate: '', description: '' })}
            onRemove={(i) => handlers.onRemoveDynamic(i, 'experience')}
            onImprove={(text, i) => handlers.onImproveText(text, 'experience', i)}
          />
        );
        
      case 'projects':
        return (
          <Projects
            data={data.projects}
            onChange={(e, i) => handlers.onDynamicChange(e, i, 'projects')}
            onAdd={() => handlers.onAddDynamic('projects', { name: '', link: '', description: '' })}
            onRemove={(i) => handlers.onRemoveDynamic(i, 'projects')}
            onImprove={(text, i) => handlers.onImproveText(text, 'projects', i)}
          />
        );
        
      case 'education':
        return (
          <Education
            data={data.education}
            onChange={(e, i) => handlers.onDynamicChange(e, i, 'education')}
            onAdd={() => handlers.onAddDynamic('education', { school: '', degree: '', startDate: '', endDate: '' })}
            onRemove={(i) => handlers.onRemoveDynamic(i, 'education')}
          />
        );
        
      case 'skills':
        return (
          <Skills
            data={data.skills}
            onChange={handlers.onSkillChange}
            onAdd={handlers.onAddSkill}
            onRemove={handlers.onRemoveSkill}
          />
        );
        
      case 'certifications':
        return (
          <Certifications
            data={data.certifications}
            onChange={(e, i) => handlers.onDynamicChange(e, i, 'certifications')}
            onAdd={() => handlers.onAddDynamic('certifications', { name: '', issuer: '', date: '' })}
            onRemove={(i) => handlers.onRemoveDynamic(i, 'certifications')}
          />
        );
        
      default:
        return <PersonalInfo data={data.personalInfo} onChange={handlers.onPersonalInfoChange} />;
    }
  };

  return (
    <div>
      {renderSection()}
      
    </div>
  );
}

export default ResumeForm;