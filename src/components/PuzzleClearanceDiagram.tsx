export default function PuzzleClearanceDiagram({
  puzzleW = 31.5,
  puzzleH = 23.5,
  boardW = 35.4,
  boardH = 26.8,
  maxClearanceIn = 3.0,
}: {
  puzzleW?: number;
  puzzleH?: number;
  boardW?: number;
  boardH?: number;
  maxClearanceIn?: number;
}) {
  return (
    <div className="rounded-3xl border border-[#dfd9cc] bg-[#0c1821] p-5 text-white shadow-xl">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6ee7b7]">
          Blueprint · Usable Workspace vs Under-Couch Height
        </span>
        <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-[#fbbf24]">
          1:1 Fit Check
        </span>
      </div>

      <svg
        viewBox="0 0 520 265"
        role="img"
        aria-label="Diagram comparing finished jigsaw puzzle size, inner usable board area, sorting rim, and under-couch clearance height"
        className="h-auto w-full"
      >
        {/* Outer Wood Frame */}
        <rect
          x="22"
          y="22"
          width="284"
          height="196"
          rx="12"
          fill="#1f2f3c"
          stroke="#d97706"
          strokeWidth="3"
        />
        {/* Inner Usable Surface */}
        <rect
          x="36"
          y="36"
          width="256"
          height="168"
          rx="6"
          fill="#12272f"
          stroke="#34d399"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        {/* Finished Puzzle Area */}
        <rect
          x="56"
          y="54"
          width="216"
          height="132"
          rx="4"
          fill="rgba(251, 191, 36, 0.2)"
          stroke="#fbbf24"
          strokeWidth="2.5"
        />
        <text x="164" y="114" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">
          Finished Puzzle Footprint
        </text>
        <text x="164" y="135" textAnchor="middle" fill="#fff" fontSize="13" fontFamily="monospace">
          {puzzleW.toFixed(1)}&quot; × {puzzleH.toFixed(1)}&quot;
        </text>
        <text x="164" y="198" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontFamily="monospace">
          Min Inner Board: {boardW.toFixed(1)}&quot; × {boardH.toFixed(1)}&quot;
        </text>
        <text x="164" y="15" textAnchor="middle" fill="#cbd5e1" fontSize="10.5">
          Raised Lip / Frame adds 0.75&quot;–1.5&quot; outside usable zone
        </text>

        {/* Sorting Drawers indicator */}
        <rect x="46" y="224" width="68" height="18" rx="4" fill="#d97706" opacity="0.85" />
        <rect x="128" y="224" width="68" height="18" rx="4" fill="#d97706" opacity="0.85" />
        <rect x="210" y="224" width="68" height="18" rx="4" fill="#d97706" opacity="0.85" />
        <text x="164" y="256" textAnchor="middle" fill="#94a3b8" fontSize="10.5">
          Pull-out sorting drawers replace open-border sprawl
        </text>

        {/* Right Side: Under-Couch Side Profile */}
        <rect x="332" y="34" width="166" height="84" rx="14" fill="#233746" stroke="#64748b" strokeWidth="2" />
        <text x="415" y="76" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">
          Sofa / Bed Skirt
        </text>
        <rect x="344" y="118" width="12" height="62" rx="3" fill="#475569" />
        <rect x="474" y="118" width="12" height="62" rx="3" fill="#475569" />

        {/* Floor line */}
        <line x1="324" y1="180" x2="506" y2="180" stroke="#94a3b8" strokeWidth="2" />

        {/* Board with Cover sliding underneath */}
        <rect x="364" y="152" width="102" height="22" rx="4" fill="#d97706" />
        <rect x="364" y="147" width="102" height="5" rx="2" fill="#34d399" />
        <text x="415" y="138" textAnchor="middle" fill="#6ee7b7" fontSize="10.5" fontFamily="monospace">
          Clearance ≤ {maxClearanceIn.toFixed(2)}&quot;
        </text>
        <text x="415" y="202" textAnchor="middle" fill="#fbbf24" fontSize="11" fontWeight="700">
          Board + Hard Lid Height
        </text>
        <text x="415" y="220" textAnchor="middle" fill="#94a3b8" fontSize="10">
          Measure floor-to-skirt &amp;
        </text>
        <text x="415" y="234" textAnchor="middle" fill="#94a3b8" fontSize="10">
          center support leg gap
        </text>
      </svg>
    </div>
  );
}
