import React from 'react';

interface MapCueSvgProps {
  heading: string;
  subheading: string;
  step1Title: string;
  step1Desc: string;
  step2Title: string;
  step2Desc: string;
  step3Title: string;
  step3Desc: string;
}

export const MapCueSvg: React.FC<MapCueSvgProps> = ({
  heading,
  subheading,
  step1Title,
  step1Desc,
  step2Title,
  step2Desc,
  step3Title,
  step3Desc,
}) => {
  return (
    <section
      id="workflow"
      className="no-print rounded-2xl border border-slate-200 bg-white p-6 md:p-8"
    >
      <div className="max-w-3xl mb-6">
        <h2 className="text-xl md:text-2xl font-bold text-slate-900 tracking-tight">
          {heading}
        </h2>
        <p className="mt-1.5 text-sm md:text-base text-slate-600">{subheading}</p>
      </div>

      {/* Static Deterministic SVG Architecture Diagram (MapCueSvg) */}
      <div className="w-full overflow-x-auto pb-2">
        <svg
          viewBox="0 0 960 210"
          className="w-full min-w-[680px] h-auto"
          role="img"
          aria-label={heading}
        >
          <defs>
            <marker
              id="mapcue-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1E40AF" />
            </marker>
          </defs>

          {/* Step 1 Card */}
          <rect x="12" y="20" width="276" height="170" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="46" cy="54" r="16" fill="#1E40AF" />
          <text x="46" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            01
          </text>
          <text x="74" y="59" fill="#0F172A" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {step1Title.slice(0, 32)}
          </text>
          <foreignObject x="28" y="80" width="244" height="96">
            <p className="text-xs leading-relaxed text-slate-600 font-sans m-0">{step1Desc}</p>
          </foreignObject>

          {/* Connector 1 -> 2 */}
          <line
            x1="296"
            y1="105"
            x2="334"
            y2="105"
            stroke="#1E40AF"
            strokeWidth="2.2"
            strokeDasharray="5 4"
            markerEnd="url(#mapcue-arrow)"
          />

          {/* Step 2 Card */}
          <rect x="342" y="20" width="276" height="170" rx="14" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="376" cy="54" r="16" fill="#D97706" />
          <text x="376" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            02
          </text>
          <text x="404" y="59" fill="#451A03" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {step2Title.slice(0, 32)}
          </text>
          <foreignObject x="358" y="80" width="244" height="96">
            <p className="text-xs leading-relaxed text-amber-950/80 font-sans m-0">{step2Desc}</p>
          </foreignObject>

          {/* Connector 2 -> 3 */}
          <line
            x1="626"
            y1="105"
            x2="664"
            y2="105"
            stroke="#1E40AF"
            strokeWidth="2.2"
            strokeDasharray="5 4"
            markerEnd="url(#mapcue-arrow)"
          />

          {/* Step 3 Card */}
          <rect x="672" y="20" width="276" height="170" rx="14" fill="#ECFDF5" stroke="#10B981" strokeWidth="1.5" />
          <circle cx="706" cy="54" r="16" fill="#059669" />
          <text x="706" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            03
          </text>
          <text x="734" y="59" fill="#064E3B" fontSize="15" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            {step3Title.slice(0, 32)}
          </text>
          <foreignObject x="688" y="80" width="244" height="96">
            <p className="text-xs leading-relaxed text-emerald-950/80 font-sans m-0">{step3Desc}</p>
          </foreignObject>
        </svg>
      </div>
    </section>
  );
};
