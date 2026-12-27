import React from 'react';
import type { IllustrationId, SideAccentId } from '../types/print';

export interface ArtworkPalette {
  pageFill: string;
  ink: string;
  accentFill: string;
  secondaryFill: string;
  eyeWhite: string;
  shadowFill: string;
}

interface CenterArtworkProps {
  illustration: IllustrationId;
  palette: ArtworkPalette;
  x: number;
  y: number;
  scale?: number;
}

/**
 * Pure-vector retro coffee illustrations using flat fills and clean strokes only
 * (zero SVG filters, gradients, foreignObject, or Tailwind classes for 100% PDF fidelity).
 */
export function CenterCoffeeArtwork({
  illustration,
  palette,
  x,
  y,
  scale = 1,
}: CenterArtworkProps) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {illustration === 'bouncing-cup' ? (
        <BouncingCupMascot palette={palette} />
      ) : illustration === 'iced-coffee' ? (
        <IcedCoffeeMascot palette={palette} />
      ) : illustration === 'togo-cup' ? (
        <ToGoCupMascot palette={palette} />
      ) : (
        <RoastedBeansEmblem palette={palette} />
      )}
    </g>
  );
}

function BouncingCupMascot({ palette }: { palette: ArtworkPalette }) {
  const sw = 4.2;

  return (
    <g>
      {/* Flat Ground Shadow */}
      <ellipse cx={6} cy={118} rx={68} ry={9.5} fill={palette.shadowFill} />

      {/* Bouncy Rubber-Hose Legs (upright relative to ground, jumping mid-air) */}
      <g>
        {/* Left jumping leg */}
        <path
          d="M -6 56 L -15 86 C -17 92 -23 93 -29 88 L -38 80 C -42 77 -38 71 -33 74 L -23 79 L -16 54 Z"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Right jumping leg */}
        <path
          d="M 27 45 L 15 84 C 13 90 6 91 0 86 L -8 78 C -12 75 -8 69 -3 72 L 7 78 L 16 47 Z"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Tilted Cup Body, Handle, Splash & Expressive Cartoon Face */}
      <g transform="translate(2, -4) rotate(-18)">
        {/* Curled Retro Handle on Right */}
        <path
          d="M 60 -24 C 95 -36 112 2 92 28 C 78 44 54 44 46 31 C 42 25 46 16 55 17 C 64 18 75 16 78 5 C 80 -5 70 -14 58 -8 C 52 -5 49 -15 57 -22 Z"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Inner spiral hook detail inside handle */}
        <path
          d="M 59 -5 C 66 -8 73 -3 71 4 C 69 9 62 10 58 6"
          fill="none"
          stroke={palette.ink}
          strokeWidth={3.4}
          strokeLinecap="round"
        />

        {/* Cup Outer Rounded Bowl */}
        <path
          d="M -68 -24 L -60 12 C -54 54 -25 74 4 74 C 35 74 58 52 63 10 L 67 -24 Z"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Cup Rim Oval Opening */}
        <ellipse
          cx={0}
          cy={-24}
          rx={68}
          ry={21}
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
        />

        {/* Inner Rim Contour Line */}
        <path
          d="M -54 -23 C -42 -12 40 -12 54 -24"
          fill="none"
          stroke={palette.ink}
          strokeWidth={2.8}
          strokeLinecap="round"
        />

        {/* Dynamic Splashing Coffee Wave Bursting Out of Rim */}
        <path
          d="M -48 -20 C -50 -36 -33 -41 -26 -35 C -23 -47 -13 -54 -7 -47 C -5 -68 5 -95 22 -96 C 34 -96 34 -76 26 -64 C 38 -66 44 -55 37 -44 C 48 -42 53 -30 48 -20 C 33 -10 -32 -10 -48 -20 Z"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner Splash Swirl Line */}
        <path
          d="M -22 -24 C -6 -22 14 -31 20 -46"
          fill="none"
          stroke={palette.ink}
          strokeWidth={2.8}
          strokeLinecap="round"
        />
        <path
          d="M 8 -20 C 20 -22 30 -28 34 -37"
          fill="none"
          stroke={palette.ink}
          strokeWidth={2.5}
          strokeLinecap="round"
        />

        {/* Floating Coffee Splash Droplets */}
        <ellipse
          cx={-22}
          cy={-74}
          rx={6.5}
          ry={10.5}
          transform="rotate(20 -22 -74)"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={3.4}
        />
        <ellipse
          cx={50}
          cy={-66}
          rx={4.5}
          ry={7.5}
          transform="rotate(14 50 -66)"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={3.2}
        />

        {/* Expressive Half-Lidded Cartoon Eyes */}
        <g transform="translate(-4, 16)">
          {/* Left Eye White Sclera */}
          <ellipse
            cx={-18}
            cy={7}
            rx={17}
            ry={21}
            fill={palette.eyeWhite}
            stroke={palette.ink}
            strokeWidth={3.4}
          />
          {/* Right Eye White Sclera */}
          <ellipse
            cx={16}
            cy={7}
            rx={18}
            ry={22}
            fill={palette.eyeWhite}
            stroke={palette.ink}
            strokeWidth={3.4}
          />

          {/* Left Pie-Cut Pupil */}
          <path
            d="M -13 11 m -11 0 a 11 11 0 1 0 22 0 a 11 11 0 1 0 -22 0"
            fill={palette.ink}
          />
          {/* Left Pie-Cut Notch */}
          <polygon points="-13,11 -24,14 -19,21" fill={palette.eyeWhite} />

          {/* Right Pie-Cut Pupil */}
          <path
            d="M 19 11 m -11.5 0 a 11.5 11.5 0 1 0 23 0 a 11.5 11.5 0 1 0 -23 0"
            fill={palette.ink}
          />
          {/* Right Pie-Cut Notch */}
          <polygon points="19,11 8,14 13,22" fill={palette.eyeWhite} />

          {/* Heavy Relaxed Eyelids Over Upper Eyes */}
          <path
            d="M -36 3 C -36 -16 -2 -18 -1 3 C -10 8 -26 8 -36 3 Z"
            fill={palette.accentFill}
            stroke={palette.ink}
            strokeWidth={3.4}
            strokeLinejoin="round"
          />
          <path
            d="M -2 3 C -1 -17 34 -17 35 3 C 25 8 8 8 -2 3 Z"
            fill={palette.accentFill}
            stroke={palette.ink}
            strokeWidth={3.4}
            strokeLinejoin="round"
          />

          {/* Outer Brow Curves */}
          <path
            d="M -36 -5 C -33 -17 -14 -21 -4 -14"
            fill="none"
            stroke={palette.ink}
            strokeWidth={3.2}
            strokeLinecap="round"
          />
          <path
            d="M 2 -14 C 14 -21 33 -16 36 -5"
            fill="none"
            stroke={palette.ink}
            strokeWidth={3.2}
            strokeLinecap="round"
          />

          {/* Cheeky Cartoon Smile */}
          <path
            d="M -17 34 C -7 44 10 44 21 33"
            fill="none"
            stroke={palette.ink}
            strokeWidth={3.4}
            strokeLinecap="round"
          />
          {/* Smile Corner Dimples */}
          <path
            d="M -20 31 C -17 33 -15 35 -14 37"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
          <path
            d="M 18 36 C 20 34 22 32 24 30"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.8}
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
}

function IcedCoffeeMascot({ palette }: { palette: ArtworkPalette }) {
  const sw = 4.2;

  return (
    <g>
      {/* Flat Ground Shadow */}
      <ellipse cx={0} cy={118} rx={64} ry={9.5} fill={palette.shadowFill} />

      {/* Playful Strolling Legs */}
      <path
        d="M -18 68 L -28 96 C -30 102 -36 103 -43 99 L -50 94 C -54 91 -50 85 -45 87 L -35 90 L -26 67 Z"
        fill={palette.accentFill}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 18 68 L 28 96 C 30 102 36 103 43 99 L 50 94 C 54 91 50 85 45 87 L 35 90 L 26 67 Z"
        fill={palette.accentFill}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g transform="rotate(6 0 0)">
        {/* Angled Retro Striped Straw */}
        <path
          d="M 8 -74 L 18 -110 L 42 -116 L 45 -104 L 26 -99 L 18 -72 Z"
          fill={palette.secondaryFill}
          stroke={palette.ink}
          strokeWidth={3.8}
          strokeLinejoin="round"
        />
        <line x1={13} y1={-88} x2={22} y2={-86} stroke={palette.ink} strokeWidth={2.8} />
        <line x1={16} y1={-100} x2={25} y2={-97} stroke={palette.ink} strokeWidth={2.8} />
        <line x1={30} y1={-113} x2={34} y2={-102} stroke={palette.ink} strokeWidth={2.8} />

        {/* Domed Café Lid */}
        <path
          d="M -50 -46 C -48 -80 48 -80 50 -46 Z"
          fill={palette.eyeWhite}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        {/* Lid Rim Collar */}
        <rect
          x={-58}
          y={-50}
          width={116}
          height={14}
          rx={7}
          fill={palette.secondaryFill}
          stroke={palette.ink}
          strokeWidth={sw}
        />

        {/* Iced Tumbler Cup Body */}
        <path
          d="M -52 -36 L -40 62 C -38 72 -24 76 0 76 C 24 76 38 72 40 62 L 52 -36 Z"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Floating Ice Cubes Near Top */}
        <rect
          x={-34}
          y={-28}
          width={22}
          height={20}
          rx={4}
          transform="rotate(-12 -23 -18)"
          fill={palette.eyeWhite}
          stroke={palette.ink}
          strokeWidth={3.2}
        />
        <rect
          x={-6}
          y={-30}
          width={20}
          height={18}
          rx={4}
          transform="rotate(10 4 -21)"
          fill={palette.eyeWhite}
          stroke={palette.ink}
          strokeWidth={3.2}
        />
        <rect
          x={18}
          y={-25}
          width={19}
          height={18}
          rx={4}
          transform="rotate(-16 27 -16)"
          fill={palette.eyeWhite}
          stroke={palette.ink}
          strokeWidth={3.2}
        />

        {/* Expressive Cartoon Face */}
        <g transform="translate(0, 18)">
          <ellipse cx={-15} cy={0} rx={13} ry={17} fill={palette.eyeWhite} stroke={palette.ink} strokeWidth={3.4} />
          <ellipse cx={15} cy={0} rx={13} ry={17} fill={palette.eyeWhite} stroke={palette.ink} strokeWidth={3.4} />
          <circle cx={-11} cy={2} r={7.5} fill={palette.ink} />
          <polygon points="-11,2 -19,5 -15,10" fill={palette.eyeWhite} />
          <circle cx={19} cy={2} r={7.5} fill={palette.ink} />
          <polygon points="19,2 11,5 15,10" fill={palette.eyeWhite} />
          {/* Happy Grin */}
          <path
            d="M -16 25 C -8 37 8 37 16 25"
            fill="none"
            stroke={palette.ink}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <line x1={-20} y1={24} x2={-14} y2={26} stroke={palette.ink} strokeWidth={2.8} strokeLinecap="round" />
          <line x1={20} y1={24} x2={14} y2={26} stroke={palette.ink} strokeWidth={2.8} strokeLinecap="round" />
        </g>
      </g>
    </g>
  );
}

function ToGoCupMascot({ palette }: { palette: ArtworkPalette }) {
  const sw = 4.2;

  return (
    <g>
      {/* Flat Ground Shadow */}
      <ellipse cx={0} cy={118} rx={64} ry={9.5} fill={palette.shadowFill} />

      {/* Rising Retro Steam Curls */}
      <path
        d="M -22 -86 C -30 -98 -12 -106 -20 -118"
        fill="none"
        stroke={palette.ink}
        strokeWidth={3.6}
        strokeLinecap="round"
      />
      <path
        d="M 0 -90 C -8 -104 10 -112 2 -124"
        fill="none"
        stroke={palette.ink}
        strokeWidth={3.6}
        strokeLinecap="round"
      />
      <path
        d="M 22 -86 C 14 -98 32 -106 24 -118"
        fill="none"
        stroke={palette.ink}
        strokeWidth={3.6}
        strokeLinecap="round"
      />

      {/* Jaunty Walking Legs */}
      <path
        d="M -16 68 L -24 96 C -26 102 -32 103 -39 99 L -46 94 C -50 90 -46 84 -40 87 L -30 90 L -23 67 Z"
        fill={palette.accentFill}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 16 68 L 32 94 C 35 100 42 100 48 95 L 54 89 C 58 85 53 80 48 83 L 39 87 L 24 66 Z"
        fill={palette.accentFill}
        stroke={palette.ink}
        strokeWidth={sw}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g transform="rotate(-6 0 4)">
        {/* Two-Tier Sip Lid */}
        <path
          d="M -46 -64 L -41 -76 L 41 -76 L 46 -64 Z"
          fill={palette.eyeWhite}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />
        <rect
          x={-58}
          y={-64}
          width={116}
          height={15}
          rx={5}
          fill={palette.eyeWhite}
          stroke={palette.ink}
          strokeWidth={sw}
        />

        {/* Tapered Paper Cup Body */}
        <path
          d="M -50 -49 L -36 68 C -35 74 -20 77 0 77 C 20 77 35 74 36 68 L 50 -49 Z"
          fill={palette.secondaryFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Contrasting Center Cup Sleeve */}
        <path
          d="M -47 -22 L -40 42 L 40 42 L 47 -22 Z"
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
          strokeLinejoin="round"
        />

        {/* Cheerful Mascot Face on Sleeve */}
        <g transform="translate(0, 6)">
          <ellipse cx={-14} cy={-4} rx={12.5} ry={16} fill={palette.eyeWhite} stroke={palette.ink} strokeWidth={3.3} />
          <ellipse cx={14} cy={-4} rx={12.5} ry={16} fill={palette.eyeWhite} stroke={palette.ink} strokeWidth={3.3} />
          <circle cx={-10} cy={-2} r={7} fill={palette.ink} />
          <polygon points="-10,-2 -17,1 -13,6" fill={palette.eyeWhite} />
          <circle cx={18} cy={-2} r={7} fill={palette.ink} />
          <polygon points="18,-2 11,1 15,6" fill={palette.eyeWhite} />

          <path
            d="M -15 19 C -6 29 6 29 15 19"
            fill="none"
            stroke={palette.ink}
            strokeWidth={3.4}
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
}

function RoastedBeansEmblem({ palette }: { palette: ArtworkPalette }) {
  const sw = 4.4;

  return (
    <g>
      {/* Flat Ground Shadow */}
      <ellipse cx={0} cy={112} rx={72} ry={9} fill={palette.shadowFill} />

      {/* Outer Retro Sunburst Ring Accent */}
      <circle
        cx={0}
        cy={-4}
        r={86}
        fill="none"
        stroke={palette.ink}
        strokeWidth={2.4}
        strokeDasharray="7 7"
      />

      {/* Back Roasted Coffee Bean (Left Tilted) */}
      <g transform="translate(-30, -10) rotate(-32)">
        <ellipse
          cx={0}
          cy={0}
          rx={42}
          ry={62}
          fill={palette.secondaryFill}
          stroke={palette.ink}
          strokeWidth={sw}
        />
        <path
          d="M 0 -58 C -16 -24 16 24 0 58"
          fill="none"
          stroke={palette.ink}
          strokeWidth={4.6}
          strokeLinecap="round"
        />
        <path
          d="M -22 -24 C -28 -6 -26 16 -16 32"
          fill="none"
          stroke={palette.ink}
          strokeWidth={2.6}
          strokeLinecap="round"
        />
      </g>

      {/* Front Roasted Coffee Bean (Right Tilted) */}
      <g transform="translate(28, 12) rotate(26)">
        <ellipse
          cx={0}
          cy={0}
          rx={44}
          ry={64}
          fill={palette.accentFill}
          stroke={palette.ink}
          strokeWidth={sw}
        />
        <path
          d="M 0 -60 C 17 -25 -17 25 0 60"
          fill="none"
          stroke={palette.ink}
          strokeWidth={4.8}
          strokeLinecap="round"
        />
        <path
          d="M 22 -28 C 28 -8 27 14 17 30"
          fill="none"
          stroke={palette.eyeWhite}
          strokeWidth={3}
          strokeLinecap="round"
        />
      </g>

      {/* Four-Point Roaster Sparkles */}
      <path
        d="M -78 -62 L -74 -50 L -62 -46 L -74 -42 L -78 -30 L -82 -42 L -94 -46 L -82 -50 Z"
        fill={palette.ink}
      />
      <path
        d="M 78 -56 L 81 -46 L 91 -43 L 81 -40 L 78 -30 L 75 -40 L 65 -43 L 75 -46 Z"
        fill={palette.ink}
      />
    </g>
  );
}

interface SideAccentProps {
  accent: SideAccentId;
  palette: ArtworkPalette;
  x: number;
  y: number;
  flipX?: boolean;
  scale?: number;
}

export function SideAccentGraphic({
  accent,
  palette,
  x,
  y,
  flipX = false,
  scale = 1,
}: SideAccentProps) {
  if (accent === 'none') {
    return null;
  }

  const sx = flipX ? -scale : scale;

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      {accent === 'starbursts' ? (
        /* Authentic 8-point mid-century starburst matching the reference flyer */
        <polygon
          points="0,-42 8,-14 33,-29 16,-6 43,2 15,10 29,34 6,16 -2,43 -10,16 -34,29 -17,6 -42,-3 -15,-10 -28,-34 -6,-16"
          fill={palette.ink}
        />
      ) : accent === 'beans' ? (
        <g>
          <g transform="translate(-8, -10) rotate(-25)">
            <ellipse
              cx={0}
              cy={0}
              rx={13}
              ry={19}
              fill={palette.accentFill}
              stroke={palette.ink}
              strokeWidth={3}
            />
            <path
              d="M 0 -17 C -5 -6 5 6 0 17"
              fill="none"
              stroke={palette.ink}
              strokeWidth={2.6}
              strokeLinecap="round"
            />
          </g>
          <g transform="translate(14, 14) rotate(28)">
            <ellipse
              cx={0}
              cy={0}
              rx={12}
              ry={17}
              fill={palette.ink}
              stroke={palette.ink}
              strokeWidth={2.5}
            />
            <path
              d="M 0 -15 C 4 -5 -4 5 0 15"
              fill="none"
              stroke={palette.pageFill}
              strokeWidth={2.4}
              strokeLinecap="round"
            />
          </g>
        </g>
      ) : (
        /* Retro Steam Swirls */
        <g>
          <path
            d="M -12 34 C -24 14 14 4 -6 -16 C -16 -26 -6 -36 4 -34"
            fill="none"
            stroke={palette.ink}
            strokeWidth={4.2}
            strokeLinecap="round"
          />
          <path
            d="M 10 26 C 0 12 28 2 14 -14 C 6 -22 14 -30 22 -28"
            fill="none"
            stroke={palette.ink}
            strokeWidth={3.4}
            strokeLinecap="round"
          />
        </g>
      )}
    </g>
  );
}
