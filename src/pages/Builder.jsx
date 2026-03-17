import { useRef, useState } from 'react';
import { useResume } from '../context/ResumeContext';
import ResumeForm from '../components/ResumeForm';
import PreviewPane from '../components/PreviewPane';

export default function Builder() {
  const { setStep, selectedTemplate, selectedTheme, resumeData } = useResume();
  const previewRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [mobileView, setMobileView] = useState('form'); // 'form' | 'preview'

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const html2pdf = (await import('html2pdf.js')).default;
      const element = previewRef.current;
      if (!element) return;

      const options = {
        margin: 0,
        filename: `${resumeData.personalInfo.fullName || 'resume'}_resume.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          letterRendering: true,
        },
        jsPDF: {
          unit: 'mm',
          format: 'a4',
          orientation: 'portrait',
        },
      };

      await html2pdf().set(options).from(element).save();
    } catch (err) {
      console.error('PDF generation failed:', err);
      alert('PDF export failed. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Builder Topbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between no-print z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setStep(2)}
            className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 transition"
          >
            ← Back
          </button>
          <div className="w-px h-5 bg-gray-200" />
          <div className="flex items-center gap-2">
            <span className="text-lg">{selectedTheme?.icon}</span>
            <span className="text-sm font-semibold text-gray-700">{selectedTemplate?.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile toggle */}
          <div className="flex lg:hidden rounded-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => setMobileView('form')}
              className={`px-3 py-1.5 text-xs font-medium transition ${mobileView === 'form' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600'}`}
            >
              Form
            </button>
            <button
              onClick={() => setMobileView('preview')}
              className={`px-3 py-1.5 text-xs font-medium transition ${mobileView === 'preview' ? 'bg-blue-500 text-white' : 'bg-white text-gray-600'}`}
            >
              Preview
            </button>
          </div>

          {/* Download Button */}
          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white transition shadow-sm ${
              downloading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md'
            }`}
          >
            {downloading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                Generating PDF...
              </>
            ) : (
              <>
                ⬇ Download PDF
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content — 2 column layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Form */}
        <div
          className={`bg-white border-r border-gray-200 flex flex-col overflow-hidden no-print ${
            mobileView === 'preview' ? 'hidden lg:flex' : 'flex'
          } w-full lg:w-[520px] shrink-0`}
        >
          <ResumeForm />
        </div>

        {/* RIGHT: Preview */}
        <div
          className={`flex-1 overflow-hidden ${
            mobileView === 'form' ? 'hidden lg:flex' : 'flex'
          } flex-col`}
        >
          <PreviewPane previewRef={previewRef} />
        </div>
      </div>
    </div>
  );
}
