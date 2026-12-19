import { X, Github } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const hotIndices = new Set([19, 20, 27, 28, 35, 36]);
  const warmIndices = new Set([11, 12, 18, 21, 26, 29, 34, 37, 43, 44]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="liquid-glass rounded-3xl max-w-2xl w-full p-6 sm:p-7 border border-cyanaccent/30 shadow-2xl max-h-[88vh] overflow-y-auto"
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <span className="inline-flex px-2.5 py-0.5 rounded-full bg-electric/15 border border-electric/30 text-[10px] font-semibold uppercase tracking-wider text-cyanaccent mb-2">
              {project.badge}
            </span>
            <h3 className="font-display font-bold text-xl text-offwhite">{project.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted hover:text-white"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 mt-5 text-xs sm:text-sm text-muted leading-relaxed">
          <p>{project.summary}</p>

          {project.hasInteractiveGrid && (
            <div className="p-4 rounded-2xl bg-[#070B14] border border-white/10 space-y-2.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-cyanaccent">Simulated 64-Node Spatial Grid (Flood-Fill Hot-Zone Demo)</span>
                <span className="text-muted">8 × 8 Virtual Silo Matrix</span>
              </div>
              <div className="grid grid-cols-8 gap-1.5">
                {Array.from({ length: 64 }, (_, i) => {
                  const cls = hotIndices.has(i)
                    ? 'bg-amber-500/75 border-amber-300/60'
                    : warmIndices.has(i)
                      ? 'bg-electric/50 border-electric/40'
                      : 'bg-cyanaccent/15 border-white/10';
                  return <div key={i} className={`h-5 rounded border ${cls}`} />;
                })}
              </div>
            </div>
          )}

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-offwhite mb-2">Key Technical Highlights</div>
            <ul className="space-y-2">
              {project.details.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-cyanaccent">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {project.tech.map((t) => (
              <span key={t} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-offwhite/90">
                {t}
              </span>
            ))}
          </div>

          <div className="p-3.5 rounded-xl bg-amber-400/5 border border-amber-300/20 text-amber-100/90 text-xs">
            {project.accuracyNote}
          </div>

          {project.githubUrl && (
            <div className="pt-2 flex justify-end">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium text-white"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
