export default function TemplateCard({ template, isSelected, onSelect }) {
  const { preview } = template;

  return (
    <button
      onClick={() => onSelect(template)}
      className={`relative group rounded-2xl overflow-hidden border-2 transition-all duration-200 focus:outline-none ${
        isSelected
          ? 'border-blue-500 shadow-xl scale-[1.02]'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-lg hover:-translate-y-1'
      }`}
    >
      {/* Mini Resume Preview */}
      <div
        className="w-full h-52 relative overflow-hidden"
        style={{ background: preview.bg }}
      >
        {/* Header bar */}
        <div
          className="w-full h-14 flex items-center px-4 gap-3"
          style={{ background: preview.header }}
        >
          <div className="w-8 h-8 rounded-full bg-white/30" />
          <div className="flex flex-col gap-1 flex-1">
            <div className="h-2.5 rounded bg-white/80 w-24" />
            <div className="h-1.5 rounded bg-white/50 w-16" />
          </div>
        </div>

        {/* Body lines */}
        <div className="p-4 space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: preview.accent }} />
            <div className="h-2 rounded bg-gray-300 flex-1" />
          </div>
          <div className="space-y-1.5 pl-4">
            <div className="h-1.5 rounded bg-gray-200 w-full" />
            <div className="h-1.5 rounded bg-gray-200 w-5/6" />
            <div className="h-1.5 rounded bg-gray-200 w-4/6" />
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: preview.accent }} />
            <div className="h-2 rounded bg-gray-300 w-24" />
          </div>
          <div className="space-y-1.5 pl-4">
            <div className="h-1.5 rounded bg-gray-200 w-full" />
            <div className="h-1.5 rounded bg-gray-200 w-4/5" />
          </div>
          <div className="flex gap-1 flex-wrap pl-4 pt-1">
            {[48, 36, 52, 40].map((w, i) => (
              <div
                key={i}
                className="h-3 rounded-full"
                style={{ width: `${w}px`, background: preview.accent + '40' }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Card footer */}
      <div className={`p-4 text-left transition-colors ${isSelected ? 'bg-blue-50' : 'bg-white'}`}>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{template.name}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{template.description}</p>
          </div>
          {isSelected && (
            <span className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 ml-2">
              ✓
            </span>
          )}
        </div>
      </div>
    </button>
  );
}
