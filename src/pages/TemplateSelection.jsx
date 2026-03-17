import { useResume } from '../context/ResumeContext';
import { templatesByTheme } from '../data/templates';
import TemplateCard from '../components/TemplateCard';

export default function TemplateSelection() {
  const { selectedTheme, selectedTemplate, setSelectedTemplate, setStep } = useResume();

  const templates = templatesByTheme[selectedTheme?.id] || [];

  const handleContinue = () => {
    if (selectedTemplate) setStep(3);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
      {/* Header */}
      <div className="text-center pt-14 pb-8 px-4">
        <button
          onClick={() => setStep(1)}
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors"
        >
          ← Back to themes
        </button>

        <div className="flex justify-center mb-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br ${selectedTheme?.color} shadow-lg`}
          >
            {selectedTheme?.icon}
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          {selectedTheme?.name} Templates
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          Choose a template design for your resume. You can switch later.
        </p>
      </div>

      <div className="text-center mb-6">
        <span className="text-sm font-semibold uppercase tracking-widest text-gray-400">Step 2 of 3 — Pick a Template</span>
      </div>

      {/* Template Grid */}
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 gap-6 pb-10">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            isSelected={selectedTemplate?.id === template.id}
            onSelect={setSelectedTemplate}
          />
        ))}
      </div>

      {/* Continue Button */}
      <div className="flex justify-center pb-16 px-4">
        <button
          onClick={handleContinue}
          disabled={!selectedTemplate}
          className={`px-10 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-200 shadow-lg ${
            selectedTemplate
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:-translate-y-0.5'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {selectedTemplate ? `Start Building →` : 'Select a template to continue'}
        </button>
      </div>
    </div>
  );
}
