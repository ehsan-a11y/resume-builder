import { useResume } from '../context/ResumeContext';
import { themes } from '../data/themes';

export default function ThemeSelection() {
  const { setSelectedTheme, setStep, selectedTheme } = useResume();

  const handleSelect = (theme) => {
    setSelectedTheme(theme);
  };

  const handleContinue = () => {
    if (selectedTheme) {
      setStep(2);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
      {/* Hero Header */}
      <div className="text-center pt-16 pb-10 px-4">
        <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
          <span>✦</span> Resume Builder
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Build Your Perfect
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600"> Resume</span>
        </h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          Start by choosing the style that matches your personality and career goals.
        </p>
      </div>

      {/* Step Label */}
      <div className="text-center mb-8">
        <span className="text-sm font-semibold uppercase tracking-widest text-gray-400">Step 1 of 3 — Choose Your Theme</span>
      </div>

      {/* Theme Cards */}
      <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-10">
        {themes.map((theme) => {
          const isSelected = selectedTheme?.id === theme.id;
          return (
            <button
              key={theme.id}
              onClick={() => handleSelect(theme)}
              className={`relative group rounded-2xl border-2 p-6 text-left transition-all duration-200 hover:shadow-xl focus:outline-none ${
                isSelected
                  ? `${theme.border} ${theme.bgLight} shadow-xl scale-[1.02]`
                  : 'border-gray-200 bg-white hover:border-gray-300 hover:-translate-y-1'
              }`}
            >
              {/* Badge */}
              <span className={`absolute -top-2.5 left-4 text-xs font-semibold px-3 py-0.5 rounded-full text-white bg-gradient-to-r ${theme.color}`}>
                {theme.badge}
              </span>

              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-3xl mb-4 bg-gradient-to-br ${theme.color} shadow-md`}>
                {theme.icon}
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">{theme.name}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{theme.description}</p>

              {/* Selected Checkmark */}
              {isSelected && (
                <div className={`absolute top-3 right-3 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs bg-gradient-to-br ${theme.color}`}>
                  ✓
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Continue Button */}
      <div className="flex justify-center pb-16 px-4">
        <button
          onClick={handleContinue}
          disabled={!selectedTheme}
          className={`px-10 py-4 rounded-xl text-white font-semibold text-lg transition-all duration-200 shadow-lg ${
            selectedTheme
              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-xl hover:-translate-y-0.5'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          {selectedTheme ? `Continue with ${selectedTheme.name} →` : 'Select a theme to continue'}
        </button>
      </div>
    </div>
  );
}
