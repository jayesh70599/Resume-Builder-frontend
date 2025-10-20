import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ResumeForm from './components/ResumeForm';
import ResumePreview from './components/ResumePreview';
import { generatePdf } from './utils/pdfGenerator';
import { saveAs } from 'file-saver';
import Header from './components/Header';
import SuggestionModal from './components/SuggestionModal';

function App() {
  const [activeSection, setActiveSection] = useState('personalInfo');
  const [resumeData, setResumeData] = useState({
    personalInfo: { name: '', email: '', phone: '', address: '' },
    summary: '',
    experience: [{ company: '', title: '', startDate: '', endDate: '', description: '' }],
    education: [{ school: '', degree: '', startDate: '', endDate: '' }],
    skills: [''],
    projects: [{ name: '', link: '', description: '' }],
    certifications: [{ name: '', issuer: '', date: '' }],
  });

  const [modalState, setModalState] = useState({
    isOpen: false,
    suggestion: '',
    originalText: '',
    target: null, // This will store where to put the text if accepted
  });

  const [suggestedKeywords, setSuggestedKeywords] = useState([]);
  const [isLoadingKeywords, setIsLoadingKeywords] = useState(false);

  // --- FORM HANDLERS ---
  const handlePersonalInfoChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({ ...prev, personalInfo: { ...prev.personalInfo, [name]: value } }));
  };

  const handleSummaryChange = (e) => {
    setResumeData(prev => ({ ...prev, summary: e.target.value }));
  };
  
  const handleSkillChange = (e, index) => {
    const newSkills = [...resumeData.skills];
    newSkills[index] = e.target.value;
    setResumeData(prev => ({ ...prev, skills: newSkills }));
  };

  const handleAddSkill = () => {
    setResumeData(prev => ({ ...prev, skills: [...prev.skills, ''] }));
  };

  const handleRemoveSkill = (index) => {
    setResumeData(prev => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }));
  };

  const handleDynamicChange = (e, index, section) => {
    const { name, value } = e.target;
    const list = [...resumeData[section]];
    list[index][name] = value;
    setResumeData(prev => ({ ...prev, [section]: list }));
  };

  const handleAddDynamic = (section, newItem) => {
    setResumeData(prev => ({ ...prev, [section]: [...prev[section], newItem] }));
  };

  const handleRemoveDynamic = (index, section) => {
    const list = [...resumeData[section]];
    list.splice(index, 1);
    setResumeData(prev => ({ ...prev, [section]: list }));
  };

  // --- AI HANDLERS ---
 // This function now also saves the original text
  const handleImproveText = async (text, section, index = null) => {
    try {
      const response = await fetch('http://localhost:8000/api/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }), // First call uses the default prompt
      });
      const { improvedText } = await response.json();
      
      setModalState({
        isOpen: true,
        suggestion: improvedText,
        originalText: text, // Save original text
        target: { section, index },
      });
    } catch (error) {
      console.error('Error improving text:', error);
      alert('Failed to improve text. Is the backend server running?');
    }
  };
  
  // NEW function to handle regeneration
  const handleRegenerateSuggestion = async (customPrompt) => {
    const { originalText } = modalState;
    try {
      const response = await fetch('http://localhost:8000/api/improve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Send the original text and the new custom prompt
        body: JSON.stringify({ text: originalText, customPrompt }),
      });
      const { improvedText } = await response.json();
      // Just update the suggestion in the modal
      setModalState(prev => ({ ...prev, suggestion: improvedText }));
    } catch (error) {
      console.error('Error regenerating suggestion:', error);
      alert('Failed to regenerate suggestion.');
    }
  };
  
  // 4. New function to handle accepting the suggestion
  const handleAcceptSuggestion = () => {
    const { suggestion, target } = modalState;
    const { section, index } = target;

    if (section === 'summary') {
      setResumeData(prev => ({ ...prev, summary: suggestion }));
    } else {
      const list = [...resumeData[section]];
      list[index].description = suggestion;
      setResumeData(prev => ({ ...prev, [section]: list }));
    }

    // Close the modal
    setModalState({ isOpen: false, suggestion: '', target: null });
  };

  // 5. New function to handle discarding the suggestion
  const handleDiscardSuggestion = () => {
    setModalState({ isOpen: false, suggestion: '', target: null });
  };
  
  const handleKeywordSuggest = async (jobDescription) => {
    setIsLoadingKeywords(true);
    setSuggestedKeywords([]);
    try {
      const response = await fetch('http://localhost:8000/api/keywords', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription }),
      });
      const { keywords } = await response.json();
      setSuggestedKeywords(keywords.split(',').map(k => k.trim()));
    } catch (error) {
      console.error('Error fetching keywords:', error);
    }
    setIsLoadingKeywords(false);
  };
  
  // --- PDF HANDLER ---
  const handleDownloadPdf = async () => {
    const pdfBytes = await generatePdf(resumeData);
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    saveAs(blob, `${resumeData.personalInfo.name || 'Resume'}.pdf`);
  };

  const handlers = {
    onPersonalInfoChange: handlePersonalInfoChange,
    onSummaryChange: handleSummaryChange,
    onSkillChange: handleSkillChange,
    onAddSkill: handleAddSkill,
    onRemoveSkill: handleRemoveSkill,
    onDynamicChange: handleDynamicChange,
    onAddDynamic: handleAddDynamic,
    onRemoveDynamic: handleRemoveDynamic,
    onImproveText: handleImproveText,
    onKeywordSuggest: handleKeywordSuggest,
    onDownloadPdf: handleDownloadPdf,
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8">
      <Header/>
      <main className="grid grid-cols-1 lg:grid-cols-[0.7fr,1.5fr,1fr] gap-8 max-w-screen-2xl mx-auto">
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} onDownloadPdf={handlers.onDownloadPdf}/>
        
        <ResumeForm
          activeSection={activeSection}
          data={resumeData}
          keywords={suggestedKeywords}
          isLoadingKeywords={isLoadingKeywords}
          {...handlers}
        />
        
        <div className="hidden lg:block">
          <div className="sticky top-8">
            <ResumePreview data={resumeData} />
          </div>
        </div>
      </main>
      <SuggestionModal
        isOpen={modalState.isOpen}
        suggestion={modalState.suggestion}
        onAccept={handleAcceptSuggestion}
        onDiscard={handleDiscardSuggestion}
        onRegenerate={handleRegenerateSuggestion}
      />
    </div>
  );
}

export default App;