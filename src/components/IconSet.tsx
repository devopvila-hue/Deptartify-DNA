import type { SVGProps } from 'react';

export type IconName =
  | 'home' | 'brand' | 'colors' | 'typography' | 'image' | 'motion'
  | 'check' | 'arrow' | 'lock' | 'eye' | 'edit' | 'globe'
  | 'user' | 'team' | 'shield' | 'sparkle' | 'folder' | 'chart'
  | 'plus' | 'search' | 'mail' | 'link' | 'clock' | 'code';

const paths: Record<IconName, React.ReactNode> = {
  home: <><path d="M3.5 10.5 12 3l8.5 7.5"/><path d="M5.5 9v11h13V9M9.5 20v-6h5v6"/></>,
  brand: <><path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4Z"/><path d="m8.2 13.2 2.4 2.4 5.4-6"/></>,
  colors: <><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18c2 0 2-3 0-3h-1a2 2 0 0 1 0-4h4a6 6 0 0 0 6-6"/><circle cx="8" cy="8" r=".7"/><circle cx="12" cy="6.5" r=".7"/><circle cx="16" cy="8" r=".7"/></>,
  typography: <><path d="M4 6V3h16v3M12 3v18M8 21h8"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 17 4.5-4 3.5 3 3-2.5 5 4.5"/></>,
  motion: <><path d="M4 7h10M4 12h16M4 17h13"/><path d="m14 4 3 3-3 3M17 14l3 3-3 3"/></>,
  check: <path d="m4 12 5 5L20 6"/>,
  arrow: <><path d="M4 12h16"/><path d="m14 6 6 6-6 6"/></>,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>,
  eye: <><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.5"/></>,
  edit: <><path d="M13.5 6.5 17.5 10.5M4 20l4.5-1 10-10a2.8 2.8 0 0 0-4-4l-10 10Z"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></>,
  user: <><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></>,
  team: <><circle cx="9" cy="8" r="3"/><path d="M3 19a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M17 14a5 5 0 0 1 4 5"/></>,
  shield: <><path d="M12 2.5 20 6v5.5c0 5-3.4 8-8 10-4.6-2-8-5-8-10V6Z"/><path d="m8.5 12 2.2 2.2 4.8-5"/></>,
  sparkle: <><path d="m12 2 1.5 5.5L19 9l-5.5 1.5L12 16l-1.5-5.5L5 9l5.5-1.5Z"/><path d="m18.5 15 .7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7Z"/></>,
  folder: <path d="M3 6.5h7l2 2h9v10.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>,
  chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  search: <><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  link: <><path d="m10 14 4-4"/><path d="M8.5 17.5 6 20a4 4 0 0 1-5.5-5.5L5 10a4 4 0 0 1 5.5 0M15.5 6.5 18 4a4 4 0 0 1 5.5 5.5L19 14a4 4 0 0 1-5.5 0"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></>,
  code: <><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></>,
};

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {paths[name]}
    </svg>
  );
}
