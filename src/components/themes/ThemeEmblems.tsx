"use client";

import { useId, type SVGProps } from "react";
import type { ThemeId } from "@/data/themes";

type EmblemProps = {
  themeId: ThemeId;
  className?: string;
};

const SASUKE_ARMS = [0, 120, -120] as const;

/**
 * Official canonical vector emblems per character theme:
 * - Naruto: Konohagakure (Hidden Leaf) Symbol
 * - Itachi: Itachi Mangekyō Sharingan
 * - Zoro: Post-Timeskip Jolly Roger (bandana skull, left-eye scar, 3 earrings, 3 katanas)
 * - Lelouch: Code Geass Sigil
 * - Sasuke: Eternal Mangekyō Sharingan (EMS)
 */
export function ThemeEmblem({ themeId, className }: EmblemProps) {
  const uid = useId().replace(/:/g, "");
  const narutoGrad = `naruto-leaf-${uid}`;
  const itachiGrad = `itachi-ms-${uid}`;
  const geassGrad = `geass-sigil-${uid}`;
  const sasukeGrad = `sasuke-ems-${uid}`;

  switch (themeId) {
    case "naruto":
      return (
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id={narutoGrad} x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <g
            transform="matrix(1.35911, 0, 0, 1.3562, 265.674, 124.785)"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Dark outer backing stroke for contrast at small and large sizes */}
            <path
              d="M -142.125,-55.25 C -140.875,-54.666667 -139.4375,-53.9375 -139.875,-49.875 C -141.1875,-46.3125 -143.6875,-43.270833 -150,-43.5 C -155.0625,-44.729167 -160.5625,-46.166667 -160.125,-56.25 C -159.6875,-61.458333 -154.25,-68.6875 -145,-68.75 C -131.625,-68.5625 -125.0625,-56.75 -125.625,-47.625 C -126.3125,-34.625 -136.70833,-27.875 -151,-26.625 C -158.66667,-26.625 -167.5625,-30.8125 -171.625,-37.125 C -176.6875,-43.6875 -178.64583,-57.208333 -174.375,-66.125 C -169.85417,-75.666667 -161.3244,-81.672042 -151.25,-81.875 C -141.89583,-82.0625 -135.75,-78.541667 -132.25,-76.375 L -124,-84.375"
              stroke="#0B0805"
              strokeWidth="6.4"
              strokeOpacity="0.55"
            />
            <path
              d="M -172.625,-69.25 C -177.5736,-61.537772 -180.88532,-51.495796 -184.25,-45.375 C -186.66667,-40.125 -189.95833,-37.125 -193.375,-33.125 C -179.80766,-25.257434 -158.89934,-24.622727 -145.3125,-27.4375"
              stroke="#0B0805"
              strokeWidth="6.4"
              strokeOpacity="0.55"
            />
            {/* Official Konohagakure spiral + stem */}
            <path
              d="M -142.125,-55.25 C -140.875,-54.666667 -139.4375,-53.9375 -139.875,-49.875 C -141.1875,-46.3125 -143.6875,-43.270833 -150,-43.5 C -155.0625,-44.729167 -160.5625,-46.166667 -160.125,-56.25 C -159.6875,-61.458333 -154.25,-68.6875 -145,-68.75 C -131.625,-68.5625 -125.0625,-56.75 -125.625,-47.625 C -126.3125,-34.625 -136.70833,-27.875 -151,-26.625 C -158.66667,-26.625 -167.5625,-30.8125 -171.625,-37.125 C -176.6875,-43.6875 -178.64583,-57.208333 -174.375,-66.125 C -169.85417,-75.666667 -161.3244,-81.672042 -151.25,-81.875 C -141.89583,-82.0625 -135.75,-78.541667 -132.25,-76.375 L -124,-84.375"
              stroke={`url(#${narutoGrad})`}
              strokeWidth="4.6"
            />
            {/* Official Konohagakure lower-left leaf blade */}
            <path
              d="M -172.625,-69.25 C -177.5736,-61.537772 -180.88532,-51.495796 -184.25,-45.375 C -186.66667,-40.125 -189.95833,-37.125 -193.375,-33.125 C -179.80766,-25.257434 -158.89934,-24.622727 -145.3125,-27.4375"
              stroke={`url(#${narutoGrad})`}
              strokeWidth="4.6"
            />
          </g>
        </svg>
      );

    case "itachi":
      return (
        <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className={className}>
          <defs>
            <radialGradient id={itachiGrad} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5c0000" />
              <stop offset="55%" stopColor="#cf0a0a" />
              <stop offset="100%" stopColor="#8f0000" />
            </radialGradient>
          </defs>
          <circle cx="150" cy="150" r="142" fill={`url(#${itachiGrad})`} stroke="#070405" strokeWidth="12" />
          <path
            fill="#070405"
            d="M 177.6,10.7 C 135,68.4 155.4,100.7 179.8,118.5 C 260.9,160.6 274.8,214.5 255.9,244.9 C 237.3,191.9 198,172.4 158.5,194.9 C 86.9,238.6 40.7,231.2 15.7,196.6 C 58.2,203.1 109.1,193.5 107.9,128.3 C 109.5,97.6 111.5,16.6 177.6,10.7 z"
          />
          <circle cx="150" cy="150" r="20" fill="#b91c1c" />
        </svg>
      );

    case "zoro":
      return (
        <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className={className}>
          {/* Two Crossed Katanas Behind Skull — longer diagonal span so blades & hilts frame the skull cleanly */}
          <g transform="rotate(44 150 152)">
            {/* Blade */}
            <path
              d="M144 115 L143 22 L150 4 L158 24 L156 115 Z"
              fill="#E2E8F0"
              stroke="#080C0A"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path d="M145 113 L144.5 24 L150 8 L150 113 Z" fill="#FFFFFF" />
            <path d="M150 8 L156 25 L155 113 L150 113 Z" fill="#94A3B8" />
            {/* Tsuba handguard */}
            <rect x="134" y="114" width="32" height="9" rx="4.5" fill="#D4AF37" stroke="#080C0A" strokeWidth="4" />
            {/* Tsuka handle */}
            <rect x="144" y="123" width="12" height="145" rx="3" fill="#132A20" stroke="#080C0A" strokeWidth="4.5" />
            <path
              d="M145 196l10 10M155 196l-10 10M145 216l10 10M155 216l-10 10M145 236l10 10M155 236l-10 10"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            {/* Kashira pommel */}
            <rect x="141.5" y="266" width="17" height="10" rx="3.5" fill="#D4AF37" stroke="#080C0A" strokeWidth="3.5" />
          </g>

          <g transform="rotate(-44 150 152)">
            <path
              d="M144 115 L142 24 L150 4 L157 22 L156 115 Z"
              fill="#E2E8F0"
              stroke="#080C0A"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path d="M150 8 L155.5 24 L155 113 L150 113 Z" fill="#FFFFFF" />
            <path d="M144 25 L150 8 L150 113 L145 113 Z" fill="#94A3B8" />
            <rect x="134" y="114" width="32" height="9" rx="4.5" fill="#D4AF37" stroke="#080C0A" strokeWidth="4" />
            <rect x="144" y="123" width="12" height="145" rx="3" fill="#132A20" stroke="#080C0A" strokeWidth="4.5" />
            <path
              d="M145 196l10 10M155 196l-10 10M145 216l10 10M155 216l-10 10M145 236l10 10M155 236l-10 10"
              stroke="#10B981"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect x="141.5" y="266" width="17" height="10" rx="3.5" fill="#D4AF37" stroke="#080C0A" strokeWidth="3.5" />
          </g>

          {/* Expressive Bandana Knot Tails on Left Side */}
          <path
            d="M84 122 C60 102 38 106 20 120 C36 134 54 138 78 132 Z"
            fill="#123024"
            stroke="#080C0A"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <path
            d="M82 132 C56 138 36 156 22 178 C44 172 62 160 84 142 Z"
            fill="#0D241B"
            stroke="#080C0A"
            strokeWidth="6"
            strokeLinejoin="round"
          />

          {/* Three Iconic Gold Teardrop Earrings (Left Ear) */}
          <g fill="#EAB308" stroke="#080C0A" strokeWidth="3">
            <ellipse cx="75" cy="172" rx="4.8" ry="9.5" transform="rotate(14 75 172)" />
            <ellipse cx="83" cy="182" rx="4.8" ry="9.5" transform="rotate(8 83 182)" />
            <ellipse cx="91" cy="191" rx="4.8" ry="9.5" transform="rotate(2 91 191)" />
          </g>

          {/* Skull Cranium & Cheekbones */}
          <path
            d="M88 142 C84 96 112 68 152 68 C192 68 220 96 216 142 C224 155 222 177 207 186 L202 199 C199 224 179 236 152 236 C125 236 105 224 102 199 L97 186 C82 177 80 155 88 142 Z"
            fill="#F8FAFC"
            stroke="#080C0A"
            strokeWidth="7"
            strokeLinejoin="round"
          />

          {/* Zoro's Dark Bandana Over Forehead */}
          <path
            d="M84 132 C84 88 114 64 152 64 C190 64 220 88 220 132 C198 122 175 119 152 119 C129 119 106 122 84 132 Z"
            fill="#0F291E"
            stroke="#080C0A"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path
            d="M104 107 C128 99 176 99 200 107"
            stroke="#10B981"
            strokeOpacity="0.65"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Knot Base */}
          <circle cx="83" cy="130" r="9.5" fill="#133829" stroke="#080C0A" strokeWidth="5.5" />

          {/* Left Eye (Closed / Scarred) & Right Eye (Dark Socket) */}
          <ellipse cx="123" cy="153" rx="16.5" ry="15.5" fill="#1E293B" fillOpacity="0.16" />
          <path d="M108 153 C117 159 129 159 138 153" stroke="#080C0A" strokeWidth="5.5" strokeLinecap="round" />
          {/* Iconic vertical scar across left eye */}
          <path d="M126 125 L119 180" stroke="#080C0A" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M125.5 128 L119.5 177" stroke="#EF4444" strokeWidth="2.2" strokeLinecap="round" />

          <ellipse cx="180" cy="153" rx="17.5" ry="16.5" fill="#080C0A" />
          <circle cx="175" cy="147" r="3" fill="#34D399" fillOpacity="0.55" />

          {/* Nose Cavity */}
          <path d="M152 166 L144 181 L160 181 Z" fill="#080C0A" strokeLinejoin="round" />

          {/* Third Katana (Wado Ichimonji) Clenched Horizontally in Teeth */}
          <rect x="20" y="196" width="70" height="15" rx="3" fill="#F8FAFC" stroke="#080C0A" strokeWidth="4.5" />
          <path d="M32 197l8 13M45 197l8 13M58 197l8 13M71 197l8 13" stroke="#1E293B" strokeWidth="3" />
          <rect x="16" y="195" width="9" height="17" rx="2.5" fill="#D4AF37" stroke="#080C0A" strokeWidth="3.5" />
          <rect x="88" y="185" width="11" height="36" rx="5" fill="#D4AF37" stroke="#080C0A" strokeWidth="4.5" />
          <path
            d="M99 197 L268 196 L288 203.5 L266 211 L99 211 Z"
            fill="#E2E8F0"
            stroke="#080C0A"
            strokeWidth="4.5"
            strokeLinejoin="round"
          />
          <path d="M101 198.5 L266 198 L281 203.5 L101 203.5 Z" fill="#FFFFFF" />
          <path d="M101 203.5 L281 203.5 L264 209 L101 209 Z" fill="#94A3B8" />
          {/* Teeth overlapping the blade grip */}
          <rect x="128" y="191" width="48" height="25" rx="4.5" fill="#F8FAFC" stroke="#080C0A" strokeWidth="4.5" />
          <path d="M128 203.5 h48 M140 191 v25 M152 191 v25 M164 191 v25" stroke="#080C0A" strokeWidth="3.5" />
        </svg>
      );

    case "lelouch":
      return (
        <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className={className}>
          <defs>
            <linearGradient id={geassGrad} x1="15" y1="20" x2="225" y2="210" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FF2A6D" />
              <stop offset="52%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#C026D3" />
            </linearGradient>
          </defs>
          <g transform="translate(9, 46)">
            <path
              d="M 111,147 C 122,124 131,124 139,120 C 164,110 165,93 161,73 C 158,47 197,25 218,1 L 143,36 C 129,44 132,50 134,60 C 140,79 136,87 129,94 C 123,98 110,107 92,94 C 86,88 83,76 87,60 C 89,49 92,43 79,36 L 4,1 C 28,25 64,50 60,73 C 60,93 53,105 82,120 C 92,125 100,123 110,147 z"
              fill={`url(#${geassGrad})`}
              stroke="#09060C"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            <path
              d="M 111,134 C 117,118 126,115 135,112 C 153,104 155,90 152,74 C 150,56 173,37 194,20 L 146,43 C 138,48 140,54 142,63 C 147,81 143,92 132,100 C 124,106 106,114 88,99 C 80,91 77,78 81,62 C 83,52 84,47 75,42 L 26,19 C 47,36 72,56 68,75 C 67,92 65,103 86,113 C 96,117 103,119 111,134 z"
              stroke="#FDA4AF"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              fill="none"
            />
          </g>
        </svg>
      );

    case "sasuke":
      return (
        <svg viewBox="0 0 300 300" fill="none" aria-hidden="true" className={className}>
          <defs>
            <radialGradient id={sasukeGrad} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#5c0000" />
              <stop offset="55%" stopColor="#cf0a0a" />
              <stop offset="100%" stopColor="#8f0000" />
            </radialGradient>
          </defs>
          {/* Subtle electric-indigo outer halo ring tying into Sasuke theme */}
          <circle cx="150" cy="150" r="147" stroke="#6366F1" strokeOpacity="0.45" strokeWidth="3" />
          {/* Sharingan crimson iris */}
          <circle cx="150" cy="150" r="141" fill={`url(#${sasukeGrad})`} stroke="#07060B" strokeWidth="11" />
          {/* Expanded 3-fold Eternal Mangekyō Sharingan pattern (no <use> ID collisions) */}
          {SASUKE_ARMS.map((angle) => (
            <g key={angle} transform={`rotate(${angle} 150 150)`}>
              <path
                fill="none"
                stroke="#07060B"
                strokeWidth="6"
                d="M200,150 C 200,215 170,275 150,295 C 130,275 100,215 100,150 C 100,85 130,25 150,5 C 170,25 200,85 200,150 z"
              />
              <path
                fill="#07060B"
                d="M 275,77.5 C 260,40 200,0 150,5 C 170,30 183.4,55.1 190,80 C 215,75 244.2,71.7 275,77.5 z"
              />
              <path
                fill="#07060B"
                transform="rotate(180 150 150)"
                d="M 275,77.5 C 260,40 200,0 150,5 C 170,30 183.4,55.1 190,80 C 215,75 244.2,71.7 275,77.5 z"
              />
              <path
                fill="#07060B"
                d="M 150,258.7 C 141,244 131.5,195.8 128.6,162.4 L 150,150 171.4,162.4 C 168.5,195.8 159,244 150,258.7 z"
              />
            </g>
          ))}
          <circle cx="150" cy="150" r="20" fill="#b91c1c" />
        </svg>
      );
  }
}

/** Minimal vector crow silhouette for Itachi transitions & atmospheric accents. */
export function CrowSilhouette({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 40" fill="currentColor" aria-hidden="true" className={className} {...props}>
      <path d="M61 10c-5.5 2.5-11 2-17-1-5.2-2.6-9.5-5.5-15-6-2.5-.2-5.5.8-7.5 2.5L13 3l2.5 5.5C9.5 11.5 4.5 17 1 24c6-2.5 11.5-3.2 17-2-3.5 3.5-5.5 7.5-7 13 5.5-3.8 10.5-6.2 16-7.2 3.2-.6 6.8-.4 10.2.8 4.2 1.5 8.5 4 12.8 7.4-1.5-5.8-3.8-10.2-7-13.5 6.2.5 12.2-1.5 18-5.5-3.2-.2-6.2-1.2-8.8-2.8 3.2-.8 6.1-2.2 8.8-4.2Z" />
    </svg>
  );
}
