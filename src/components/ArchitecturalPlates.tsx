import React from 'react';

export function SuiteFloorplanSvg({
  layout,
  areaSqm,
  terraceSqm,
  suiteName,
}: {
  layout: 'courtyard-l' | 'linear-sea' | 'onsen-split' | 'forest-loft';
  areaSqm: number;
  terraceSqm: number;
  suiteName: string;
}) {
  return (
    <div className="border border-[#171816]/12 bg-[#F6F5F0] p-6">
      <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-[#171816]/10 pb-3">
        <div>
          <p className="text-xs text-[#5C5E58]">Architectural Plate</p>
          <h4 className="font-serif text-lg text-[#171816]">{suiteName}</h4>
        </div>
        <span className="font-mono text-xs text-[#5C5E58] tabular-nums">
          {areaSqm} m² Interior · {terraceSqm} m² Verandah
        </span>
      </div>

      <svg
        viewBox="0 0 420 230"
        className="w-full h-auto stroke-[#171816] fill-none"
        role="img"
        aria-label={`Architectural floorplan diagram for ${suiteName}`}
      >
        <defs>
          <pattern id="tatamiGrid" width="24" height="12" patternUnits="userSpaceOnUse">
            <rect width="24" height="12" fill="none" stroke="#171816" strokeOpacity="0.12" strokeWidth="0.6" />
          </pattern>
        </defs>

        {/* Outer structural frame */}
        <rect x="20" y="20" width="380" height="190" strokeOpacity="0.18" strokeDasharray="3 3" strokeWidth="0.8" />

        {layout === 'courtyard-l' && (
          <>
            {/* Moss Courtyard */}
            <rect x="36" y="36" width="130" height="90" fill="#2B3B34" fillOpacity="0.08" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="88" cy="78" r="14" strokeOpacity="0.35" strokeWidth="0.9" />
            <text x="52" y="114" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">MOSS GARDEN</text>

            {/* Main Sleeping + Tatami Wing */}
            <rect x="166" y="36" width="218" height="106" fill="url(#tatamiGrid)" strokeWidth="1.5" />
            <rect x="268" y="48" width="96" height="62" strokeOpacity="0.55" strokeWidth="1" />
            <text x="282" y="82" className="fill-[#171816] stroke-none text-[8px] font-mono">SLEEPING PLATFORM</text>
            <text x="178" y="64" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">TATAMI TEA</text>

            {/* Verandah & Bath Wing */}
            <rect x="36" y="126" width="130" height="68" strokeWidth="1.5" />
            <rect x="50" y="140" width="58" height="40" fill="#2B3B34" fillOpacity="0.12" strokeWidth="1" />
            <text x="56" y="164" className="fill-[#171816] stroke-none text-[8px] font-mono">HINOKI TUB</text>
            <rect x="166" y="142" width="218" height="52" strokeOpacity="0.45" strokeWidth="1" />
            <text x="235" y="172" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">ENGWA VERANDAH</text>
          </>
        )}

        {layout === 'linear-sea' && (
          <>
            {/* Coastal Deck */}
            <rect x="36" y="36" width="348" height="54" fill="#2B3B34" fillOpacity="0.07" strokeOpacity="0.4" strokeWidth="1" />
            <text x="148" y="66" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">CANTILEVERED SEA DECK</text>
            {/* Living + Bed + Bath linear axis */}
            <rect x="36" y="90" width="116" height="104" strokeWidth="1.5" />
            <rect x="52" y="110" width="84" height="58" fill="#2B3B34" fillOpacity="0.11" strokeWidth="1" />
            <text x="64" y="142" className="fill-[#171816] stroke-none text-[8px] font-mono">AJI STONE BATH</text>
            <rect x="152" y="90" width="128" height="104" fill="url(#tatamiGrid)" strokeWidth="1.5" />
            <rect x="176" y="108" width="80" height="66" strokeWidth="1" />
            <text x="190" y="144" className="fill-[#171816] stroke-none text-[8px] font-mono">KING PLATFORM</text>
            <rect x="280" y="90" width="104" height="104" strokeWidth="1.5" />
            <text x="298" y="144" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">TEA & STUDY</text>
          </>
        )}

        {layout === 'onsen-split' && (
          <>
            {/* Outdoor Basalt Onsen */}
            <rect x="36" y="36" width="144" height="158" fill="#2B3B34" fillOpacity="0.09" strokeWidth="1.3" />
            <ellipse cx="108" cy="96" rx="44" ry="30" fill="#2B3B34" fillOpacity="0.14" strokeWidth="1.2" />
            <text x="72" y="99" className="fill-[#171816] stroke-none text-[8px] font-mono">BASALT ONSEN</text>
            <text x="58" y="170" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">FOREST STEAM TERRACE</text>
            {/* Interior */}
            <rect x="180" y="36" width="204" height="158" fill="url(#tatamiGrid)" strokeWidth="1.5" />
            <rect x="200" y="54" width="90" height="66" strokeWidth="1" />
            <text x="214" y="90" className="fill-[#171816] stroke-none text-[8px] font-mono">SLEEPING SUITE</text>
            <rect x="200" y="132" width="164" height="46" strokeOpacity="0.55" strokeWidth="1" />
            <text x="236" y="159" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">SUNKEN IRORI HEARTH</text>
          </>
        )}

        {layout === 'forest-loft' && (
          <>
            {/* Canopy Pier Cabin */}
            <rect x="44" y="42" width="224" height="146" fill="url(#tatamiGrid)" strokeWidth="1.5" />
            <rect x="64" y="64" width="94" height="72" strokeWidth="1" />
            <text x="76" y="103" className="fill-[#171816] stroke-none text-[8px] font-mono">CEDAR LOFT</text>
            <circle cx="212" cy="115" r="22" strokeOpacity="0.5" strokeWidth="1" />
            <text x="194" y="118" className="fill-[#5C5E58] stroke-none text-[8px] font-mono">HEARTH</text>
            {/* Covered Verandah Bath */}
            <rect x="268" y="42" width="108" height="146" fill="#2B3B34" fillOpacity="0.08" strokeWidth="1.2" />
            <rect x="292" y="74" width="60" height="78" fill="#2B3B34" fillOpacity="0.14" strokeWidth="1" />
            <text x="298" y="116" className="fill-[#171816] stroke-none text-[8px] font-mono">RAIN TUB</text>
          </>
        )}
      </svg>
    </div>
  );
}

export function DestinationContourSvg({
  regionName,
  coordinates,
  elevation,
}: {
  regionName: string;
  coordinates: string;
  elevation: string;
}) {
  return (
    <div className="border border-[#171816]/12 bg-[#ECEAE2] p-6">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <span className="text-xs text-[#5C5E58]">Topographic Plate · {regionName}</span>
        <span className="font-mono text-xs text-[#5C5E58] tabular-nums">{elevation}</span>
      </div>
      <svg
        viewBox="0 0 360 170"
        className="w-full h-auto stroke-[#2B3B34] fill-none"
        role="img"
        aria-label={`Topographic contour study of ${regionName}`}
      >
        <path d="M10 135 Q 90 105, 175 122 T 350 98" strokeOpacity="0.25" strokeWidth="1" />
        <path d="M10 112 Q 95 75, 185 95 T 350 72" strokeOpacity="0.4" strokeWidth="1" />
        <path d="M10 88 Q 105 42, 195 68 T 350 48" strokeOpacity="0.6" strokeWidth="1.1" />
        <path d="M40 62 Q 130 22, 225 46 T 340 28" strokeOpacity="0.85" strokeWidth="1.2" />
        <circle cx="195" cy="68" r="3.5" fill="#2B3B34" stroke="none" />
        <line x1="195" y1="68" x2="195" y2="152" strokeOpacity="0.3" strokeDasharray="2 2" strokeWidth="0.8" />
        <text x="204" y="148" className="fill-[#171816] stroke-none text-[9px] font-mono">
          {coordinates}
        </text>
      </svg>
    </div>
  );
}
