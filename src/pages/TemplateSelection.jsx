import { useEffect } from 'react';
import { useResume } from '../context/ResumeContext';
import { templatesByTheme, professionalColorThemes } from '../data/templates';
import TemplateCard from '../components/TemplateCard';

export default function TemplateSelection() {
  const {
    selectedTheme,
    selectedTemplate, setSelectedTemplate,
    templateColor, setTemplateColor,
    setStep,
  } = useResume();

  const templates = templatesByTheme[selectedTheme?.id] || [];
  const isProfessional = selectedTheme?.id === 'professional';

  // Default to first color theme when entering Professional selection
  useEffect(() => {
    if (isProfessional && !templateColor) {
      setTemplateColor(professionalColorThemes[0]);
    }
  }, [isProfessional]);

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
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-gradient-to-br ${selectedTheme?.color} shadow-lg`}>
            {selectedTheme?.icon}
          </div>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          {selectedTheme?.name} Templates
        </h1>
        <p className="text-gray-500 text-base max-w-md mx-auto">
          {isProfessional
            ? 'Pick a layout and personalise the sidebar color to match your style.'
            : 'Choose a template design for your resume. You can switch later.'}
        </p>
      </div>

      <div className="text-center mb-6">
        <span className="text-sm font-semibold uppercase tracking-widest text-gray-400">
          Step 2 of 3 — Pick a Template
        </span>
      </div>

      {/* ── Professional: Color Picker ─────────────────────────── */}
      {isProfessional && (
        <div className="max-w-4xl mx-auto px-4 mb-8 w-full">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-base">🎨</span>
              <h2 className="font-bold text-gray-800 text-sm">Choose Sidebar Color</h2>
              {templateColor && (
                <span
                  className="ml-auto text-xs font-semibold px-3 py-1 rounded-full text-white"
                  style={{ backgroundColor: templateColor.sidebar }}
                >
                  {templateColor.name}
                </span>
              )}
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
              {professionalColorThemes.map((ct) => {
                const isActive = templateColor?.id === ct.id;
                return (
                  <button
                    key={ct.id}
                    onClick={() => setTemplateColor(ct)}
                    title={ct.name}
                    className={`group flex flex-col items-center gap-1.5 p-2 rounded-xl transition-all duration-150 focus:outline-none ${
                      isActive
                        ? 'bg-gray-100 ring-2 ring-offset-1 ring-blue-500 scale-105'
                        : 'hover:bg-gray-50 hover:scale-105'
                    }`}
                  >
                    {/* Color swatch with accent dot */}
                    <div
                      className="w-10 h-10 rounded-xl shadow-md relative overflow-hidden"
                      style={{ backgroundColor: ct.sidebar }}
                    >
                      {/* Accent strip at bottom */}
                      <div
                        className="absolute bottom-0 left-0 right-0 h-2.5"
                        style={{ backgroundColor: ct.accent }}
                      />
                      {isActive && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-white text-sm font-bold drop-shadow">✓</span>
                        </div>
                      )}
                    </div>
                    <span className="text-[10px] text-gray-600 font-medium leading-tight text-center">
                      {ct.name}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live color preview strip */}
            {templateColor && (
              <div className="mt-4 flex items-center gap-3 p-3 rounded-xl" style={{ backgroundColor: templateColor.light }}>
                <div className="w-8 h-8 rounded-lg shrink-0" style={{ backgroundColor: templateColor.sidebar }} />
                <div className="flex-1">
                  <div className="h-2 rounded-full w-32 mb-1" style={{ backgroundColor: templateColor.sidebar + 'cc' }} />
                  <div className="h-1.5 rounded-full w-20" style={{ backgroundColor: templateColor.accent + '80' }} />
                </div>
                <span className="text-xs font-medium" style={{ color: templateColor.sidebar }}>
                  {templateColor.name} Theme
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Template Cards ─────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 gap-6 pb-10 w-full">
        {templates.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            isSelected={selectedTemplate?.id === template.id}
            onSelect={setSelectedTemplate}
            templateColor={isProfessional ? templateColor : null}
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
          {selectedTemplate ? 'Start Building →' : 'Select a template to continue'}
        </button>
      </div>
    </div>
  );
}
