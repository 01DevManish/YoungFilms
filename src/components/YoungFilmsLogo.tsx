import React from 'react';

interface YoungFilmsLogoProps {
  variant?: 'full' | 'compact' | 'icon-only' | 'badge';
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showSubtitle?: boolean;
}

export const YoungFilmsLogo: React.FC<YoungFilmsLogoProps> = ({
  variant = 'compact',
  className = '',
  size = 'md',
  showSubtitle = true,
}) => {
  // Dimension mappings
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-24 h-24',
  };

  const containerSizes = {
    sm: 'gap-2',
    md: 'gap-3',
    lg: 'gap-4',
    xl: 'gap-5',
  };

  // The Signature YF Monogram SVG with Camera Lens and Gold Viewfinder Focus Corners
  const MonogramSVG = (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
    >
      <defs>
        {/* Luxury Gold Gradients */}
        <linearGradient id="goldLinear" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fdf0cd" />
          <stop offset="30%" stopColor="#dfb76c" />
          <stop offset="70%" stopColor="#c59844" />
          <stop offset="100%" stopColor="#966b26" />
        </linearGradient>

        <linearGradient id="goldShine" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#c59844" />
          <stop offset="50%" stopColor="#fff2d6" />
          <stop offset="100%" stopColor="#c59844" />
        </linearGradient>

        {/* 3D Dark Metallic Body Gradient */}
        <linearGradient id="metallicDark" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2c2c36" />
          <stop offset="40%" stopColor="#17171d" />
          <stop offset="100%" stopColor="#0a0a0d" />
        </linearGradient>

        <linearGradient id="metallicBevel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4a4a58" />
          <stop offset="100%" stopColor="#111116" />
        </linearGradient>

        {/* Lens Glass Radial Reflection */}
        <radialGradient id="lensGlass" cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#254b6b" />
          <stop offset="45%" stopColor="#0f2033" />
          <stop offset="75%" stopColor="#070d14" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>

        <radialGradient id="lensFlare" cx="30%" cy="30%" r="35%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>

        {/* Outer Shadow Filter */}
        <filter id="logoShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="6" stdDeviation="5" floodColor="#000000" floodOpacity="0.9" />
        </filter>
      </defs>

      {/* Background Frame Corners (Gold Viewfinder Crop Marks) */}
      {/* Top Left Focus Mark */}
      <path
        d="M 32 60 L 32 32 L 60 32"
        stroke="#27272e"
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      <path
        d="M 32 46 L 32 32 L 46 32"
        stroke="url(#goldLinear)"
        strokeWidth="3.5"
        strokeLinecap="square"
      />

      {/* Bottom Right Focus Mark */}
      <path
        d="M 168 140 L 168 168 L 140 168"
        stroke="#27272e"
        strokeWidth="3.5"
        strokeLinecap="square"
      />
      <path
        d="M 168 154 L 168 168 L 154 168"
        stroke="url(#goldLinear)"
        strokeWidth="3.5"
        strokeLinecap="square"
      />

      {/* MAIN MONOGRAM "YF" */}
      <g filter="url(#logoShadow)">
        {/* Y Letter Left Wing & F Structure */}
        {/* Left top arm of Y */}
        <path
          d="M 45 42 L 72 42 L 95 86 L 75 106 Z"
          fill="url(#metallicDark)"
          stroke="url(#metallicBevel)"
          strokeWidth="1.5"
        />

        {/* Right top arm of Y swooping down into Lens base */}
        <path
          d="M 125 42 L 154 42 C 145 42 120 70 102 96 L 90 120 C 88 123 86 128 86 134 C 86 156 68 168 50 168 C 32 168 20 152 20 134 C 20 114 36 98 56 98 C 66 98 75 102 82 108 L 100 80 L 80 42 Z"
          fill="url(#metallicDark)"
          stroke="url(#metallicBevel)"
          strokeWidth="1.5"
        />

        {/* F Character (Upper Crossbar and Center Arm with Vertical Curve) */}
        {/* Top bar of F */}
        <path
          d="M 98 56 L 156 56 C 160 56 162 58 160 62 L 150 78 C 148 81 145 82 140 82 L 108 82 Z"
          fill="url(#metallicDark)"
          stroke="url(#metallicBevel)"
          strokeWidth="1.5"
        />

        {/* Middle bar and stem of F */}
        <path
          d="M 104 94 L 140 94 C 144 94 146 97 144 101 L 136 114 C 134 118 130 120 125 120 L 116 120 C 116 135 116 148 116 166 L 96 166 C 96 150 96 130 96 112 Z"
          fill="url(#metallicDark)"
          stroke="url(#metallicBevel)"
          strokeWidth="1.5"
        />

        {/* 3D Chamfer / Highlight Edges */}
        <path
          d="M 46 43 L 71 43"
          stroke="url(#goldShine)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 126 43 L 153 43"
          stroke="url(#goldShine)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M 99 57 L 155 57"
          stroke="url(#goldShine)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* CAMERA LENS APERTURE IN THE Y LOOP */}
        {/* Outer Lens Metal Rim */}
        <circle cx="58" cy="132" r="28" fill="#121216" stroke="url(#goldLinear)" strokeWidth="2.5" />
        
        {/* Stepped Lens Grooves */}
        <circle cx="58" cy="132" r="23" fill="#08080a" stroke="#2b2b36" strokeWidth="2" />
        <circle cx="58" cy="132" r="19" fill="#020203" stroke="#1f1f26" strokeWidth="1.5" />
        
        {/* Front Glass Element */}
        <circle cx="58" cy="132" r="15" fill="url(#lensGlass)" />
        
        {/* Internal Optical Aperture Blades / Iris Ring */}
        <circle cx="58" cy="132" r="10" stroke="url(#goldLinear)" strokeWidth="1" strokeDasharray="3 2" fill="none" opacity="0.7" />
        <circle cx="58" cy="132" r="6" fill="#03080e" />

        {/* Gloss Flare Reflection */}
        <ellipse cx="53" cy="126" rx="6" ry="3.5" fill="url(#lensFlare)" transform="rotate(-30 53 126)" />
        <circle cx="63" cy="138" r="1.5" fill="#ffffff" opacity="0.6" />
      </g>
    </svg>
  );

  if (variant === 'icon-only') {
    return (
      <div className={`relative inline-flex items-center justify-center shrink-0 ${iconSizes[size]} ${className}`}>
        {MonogramSVG}
      </div>
    );
  }

  if (variant === 'badge') {
    return (
      <div className={`flex flex-col items-center justify-center text-center p-6 rounded-3xl bg-[#0c0c12] border border-zinc-800 shadow-2xl ${className}`}>
        <div className="w-24 h-24 sm:w-28 sm:h-28 mb-3">
          {MonogramSVG}
        </div>
        <h3 className="font-cinzel text-xl sm:text-2xl font-bold tracking-[0.2em] text-white">
          YOUNG <span className="text-[#dfb76c]">FILMS</span>
        </h3>
        <div className="flex items-center gap-3 my-2">
          <span className="h-[1px] w-6 bg-[#dfb76c]/60" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#dfb76c] font-semibold">
            Marketing Agency • Cinema
          </span>
          <span className="h-[1px] w-6 bg-[#dfb76c]/60" />
        </div>
        <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-400 font-mono tracking-widest mt-1">
          <span>IDEAS</span>
          <span>•</span>
          <span>CONTENT</span>
          <span>•</span>
          <span>MARKETING</span>
          <span>•</span>
          <span>GROWTH</span>
        </div>
        <p className="text-[10px] text-zinc-500 tracking-[0.2em] uppercase mt-2">
          Creative Minds. Strategic Results.
        </p>
      </div>
    );
  }

  // Default: Compact Navbar / Header / Footer Brand Presentation
  return (
    <div className={`inline-flex items-center ${containerSizes[size]} ${className}`}>
      {/* Icon Emblem */}
      <div className={`relative shrink-0 ${iconSizes[size]} transition-transform duration-300 group-hover:scale-105`}>
        {MonogramSVG}
      </div>

      {/* Text Hierarchy */}
      <div className="flex flex-col text-left">
        <div className="flex items-center tracking-[0.18em]">
          <span className="font-cinzel text-base sm:text-lg xl:text-xl font-bold text-white group-hover:text-[#dfb76c] transition-colors leading-tight">
            YOUNG <span className="text-[#dfb76c]">FILMS</span>
          </span>
        </div>

        {showSubtitle && (
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="h-[1px] w-2.5 bg-[#dfb76c]/70 hidden sm:inline-block" />
            <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.25em] text-zinc-400 font-sans group-hover:text-zinc-300 transition-colors">
              Studio & Cinema
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
