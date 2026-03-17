import { useResume } from '../context/ResumeContext';
import ATS from '../templates/ATS';
import ProfessionalSidebar from '../templates/ProfessionalSidebar';
import Modern from '../templates/Modern';
import Creative from '../templates/Creative';

const templateComponents = {
  ATS,
  ProfessionalSidebar,
  Modern,
  Creative,
};

export default function PreviewPane({ previewRef }) {
  const { resumeData, selectedTemplate, templateColor } = useResume();

  if (!selectedTemplate) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100 p-8">
        <p className="text-gray-400">No template selected</p>
      </div>
    );
  }

  const TemplateComponent = templateComponents[selectedTemplate.component];

  return (
    <div className="flex-1 flex flex-col bg-gray-200 overflow-hidden">
      {/* Preview header */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center justify-between no-print">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="text-xs text-gray-500 ml-1 font-medium">{selectedTemplate.name} — Live Preview</span>
        </div>
        <span className="text-xs text-gray-400">A4 Format</span>
      </div>

      {/* Scrollable preview area */}
      <div className="flex-1 overflow-auto p-6 flex justify-center">
        <div
          ref={previewRef}
          className="a4-preview bg-white"
          style={{ width: '794px', minHeight: '1123px' }}
        >
          {TemplateComponent && (
            <TemplateComponent
              data={resumeData}
              variant={selectedTemplate.variant}
              color={selectedTemplate.component === 'ProfessionalSidebar' ? templateColor : null}
            />
          )}
        </div>
      </div>
    </div>
  );
}
