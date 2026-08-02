interface LogoProps {
  size?: number;
  withWordmark?: boolean;
  className?: string;
}

export function Logo({ size = 40, withWordmark = true, className = '' }: LogoProps) {
  const markSize = size;
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <img
        src="/logo.svg"
        alt="Deptartify logo"
        width={markSize}
        height={markSize}
        className="block"
      />
      {withWordmark && (
        <span
          className="font-semibold tracking-tight"
          style={{ fontSize: Math.max(14, Math.round(markSize * 0.55)) }}
        >
          Deptartify
        </span>
      )}
    </span>
  );
}