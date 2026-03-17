import { ResumeProvider, useResume } from './context/ResumeContext';
import ProgressBar from './components/ProgressBar';
import ThemeSelection from './pages/ThemeSelection';
import TemplateSelection from './pages/TemplateSelection';
import Builder from './pages/Builder';

function AppContent() {
  const { step } = useResume();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Show progress bar only on steps 1 & 2 (not in builder which has its own header) */}
      {step < 3 && <ProgressBar />}

      {step === 1 && <ThemeSelection />}
      {step === 2 && <TemplateSelection />}
      {step === 3 && <Builder />}
    </div>
  );
}

export default function App() {
  return (
    <ResumeProvider>
      <AppContent />
    </ResumeProvider>
  );
}
