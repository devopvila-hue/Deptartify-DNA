interface LogoProps {
  size?: number;
  withWordmark?: boolean;
  className?: string;
  /**
   * `dark` (default) renders the canonical mark white on dark surfaces
   * (TopBar, Shell, hero). `light` renders the mark black on light surfaces.
   * The SVG sources are black vector paths; the visual color is achieved via
   * CSS filter so we never have to fork the geometry.
   */
  variant?: 'dark' | 'light';
}

// Aspect ratios matching the canonical /brand/assets/ sources
const LOCKUP_ASPECT = 233 / 72; // logo-white.svg viewBox
const ICON_ASPECT = 1;          // icon.svg is square

export function Logo({
  size = 40,
  withWordmark = true,
  className = '',
  variant = 'dark',
}: LogoProps) {
  // Canonical sources are pure black paths. On the dark site (bg #000) we
  // invert them to render white. On light surfaces we leave them.
  const filterStyle =
    variant === 'dark'
      ? ({ filter: 'invert(1) hue-rotate(180deg)' } as const)
      : undefined;

  const fullWidth = withWordmark ? size * LOCKUP_ASPECT : size;
  const imgHeight = size;
  const imgWidth = withWordmark ? Math.round(fullWidth) : size;

  const src = withWordmark ? '/brand/assets/logo-white.svg' : '/brand/assets/icon.svg';
  const alt = withWordmark ? 'Departify logo' : 'Departify isotipo';

  return (
    <span className={`inline-flex items-center gap-3 ${className}`} style={filterStyle}>
      <img
        src={src}
        alt={alt}
        width={imgWidth}
        height={imgHeight}
        className="block"
        style={{ height: `${imgHeight}px`, width: `${imgWidth}px` }}
      />
    </span>
  );
}
