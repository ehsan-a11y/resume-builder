import { useResume } from '../context/ResumeContext';

const steps = [
  { id: 1, label: 'Theme', icon: '🎨' },
  { id: 2, label: 'Template', icon: '📄' },
  { id: 3, label: 'Build', icon: '✏️' },
  { id: 4, label: 'Download', icon: '⬇️' },
];

export default function ProgressBar() {
  const { step } = useResume();

  return (
    <div className="w-full bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between relative">
          {/* Connecting line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-gray-200 z-0">
            <div
              className="h-full bg-blue-500 transition-all duration-500"
              style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {steps.map((s, idx) => {
            const isCompleted = step > s.id;
            const isCurrent = step === s.id;
            const isFuture = step < s.id;

            return (
              <div key={s.id} className="flex flex-col items-center z-10">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${
                    isCompleted
                      ? 'bg-blue-500 text-white shadow-md'
                      : isCurrent
                      ? 'bg-white border-2 border-blue-500 text-blue-600 shadow-lg scale-110'
                      : 'bg-white border-2 border-gray-300 text-gray-400'
                  }`}
                >
                  {isCompleted ? '✓' : s.icon}
                </div>
                <span
                  className={`mt-2 text-xs font-medium hidden sm:block ${
                    isCurrent ? 'text-blue-600' : isCompleted ? 'text-blue-400' : 'text-gray-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
