const nodes = [
  { x: 48, y: 56, w: 148, label: 'LANDING', detail: 'Netlify · Public' },
  { x: 244, y: 56, w: 148, label: 'APP', detail: 'React · Session' },
  { x: 440, y: 56, w: 148, label: 'MIDDLEWARE', detail: 'Auth · Orchestration' },
  { x: 636, y: 56, w: 148, label: 'SUPABASE', detail: 'Postgres · RLS' },
  { x: 146, y: 244, w: 148, label: 'AGENTES', detail: 'Department workers' },
  { x: 342, y: 244, w: 148, label: 'ORQUESTADOR', detail: 'Plans · Deadlines' },
  { x: 538, y: 244, w: 148, label: 'MEMORIA', detail: 'Corporate context' },
];

export function ArchitectureDiagram() {
  return (
    <div className="surface grid-bg overflow-x-auto p-4 sm:p-7">
      <svg viewBox="0 0 832 380" role="img" aria-labelledby="architecture-title architecture-description" className="min-w-[720px] w-full h-auto">
        <title id="architecture-title">Topología del sistema Departify</title>
        <desc id="architecture-description">Flujo desde la landing y la aplicación hacia middleware y Supabase, conectado con agentes, orquestador y memoria corporativa.</desc>
        <defs>
          <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
            <path d="M0 0 8 4 0 8Z" fill="#CCFF00" />
          </marker>
        </defs>
        <g fill="none" stroke="#CCFF00" strokeWidth="2" markerEnd="url(#arrowhead)" opacity=".8">
          <path d="M196 95h42"/><path d="M392 95h42"/><path d="M588 95h42"/>
          <path d="M514 124c0 65-294 38-294 112"/><path d="M514 124c0 54-98 54-98 112"/><path d="M710 124c0 65-98 38-98 112"/>
          <path d="M300 283h36"/><path d="M496 283h36"/>
        </g>
        <g fill="#808080" fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="10" letterSpacing="1.5">
          <text x="205" y="84">REQUEST</text><text x="397" y="84">AUTH</text><text x="596" y="84">RLS</text>
        </g>
        {nodes.map((node) => (
          <g key={node.label} transform={`translate(${node.x} ${node.y})`}>
            <rect width={node.w} height="78" rx="10" fill="#0A0A0A" stroke="#404040"/>
            <circle cx="18" cy="18" r="4" fill="#CCFF00"/>
            <text x="30" y="22" fill="#CCFF00" fontSize="11" fontWeight="700" letterSpacing="1.5">{node.label}</text>
            <text x="18" y="51" fill="#F2F2F2" fontSize="12">{node.detail}</text>
          </g>
        ))}
        <g transform="translate(244 344)">
          <circle cx="5" cy="-2" r="4" fill="#CCFF00"/><text x="16" y="2" fill="#BDBDBD" fontSize="11">ACTIVE TOPOLOGY</text>
          <text x="180" y="2" fill="#808080" fontSize="11">ISOLATION: ORGANIZATION_ID</text>
          <text x="440" y="2" fill="#808080" fontSize="11">STATUS: NOMINAL</text>
        </g>
      </svg>
    </div>
  );
}
