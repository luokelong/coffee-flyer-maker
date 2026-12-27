import React from 'react';
import type {
  BorderStyleId,
  HostTier,
  IllustrationId,
  LayoutModeId,
  PaperConfig,
  SideAccentId,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  CenterCoffeeArtwork,
  SideAccentGraphic,
  type ArtworkPalette,
} from './CoffeeArtwork';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp black-and-white vector line art for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#111111]', 'bg-[#D4D4D4]'],
  },
  {
    id: 'retro-diner',
    name: 'Retro Diner',
    description: 'Vintage cream sheet, navy checkers & coral-red mascot',
    isPro: true,
    swatchClasses: ['bg-[#F5EED8]', 'bg-[#325184]', 'bg-[#F15349]'],
  },
  {
    id: 'matcha-cafe',
    name: 'Matcha Cafe',
    description: 'Soft oat cream, forest matcha ink & warm terracotta art',
    isPro: true,
    swatchClasses: ['bg-[#F4F2E9]', 'bg-[#2D523A]', 'bg-[#D46A4C]'],
  },
  {
    id: 'espresso-caramel',
    name: 'Espresso Caramel',
    description: 'Toasted parchment, dark roast ink & caramel amber mascot',
    isPro: true,
    swatchClasses: ['bg-[#F7EFE4]', 'bg-[#3B261D]', 'bg-[#D47D2A]'],
  },
];

export const ILLUSTRATION_OPTIONS: {
  id: IllustrationId;
  label: string;
  caption: string;
}[] = [
  { id: 'bouncing-cup', label: 'Bouncing Cup', caption: 'Retro splashing mascot' },
  { id: 'iced-coffee', label: 'Iced Coffee', caption: 'Chilled tumbler & straw' },
  { id: 'togo-cup', label: 'To-Go Cup', caption: 'Walking sleeve cup' },
  { id: 'coffee-beans', label: 'Roast Beans', caption: 'Classic twin beans' },
];

export const SIDE_ACCENT_OPTIONS: { id: SideAccentId; label: string }[] = [
  { id: 'starbursts', label: 'Starbursts' },
  { id: 'beans', label: 'Beans' },
  { id: 'swirls', label: 'Steam' },
  { id: 'none', label: 'None' },
];

export const BORDER_STYLE_OPTIONS: { id: BorderStyleId; label: string }[] = [
  { id: 'checkered', label: 'Checkered' },
  { id: 'framed', label: 'Double Frame' },
  { id: 'minimal', label: 'Minimal' },
];

export const LAYOUT_MODE_OPTIONS: {
  id: LayoutModeId;
  label: string;
  detail: string;
}[] = [
  { id: '1-up', label: '1-Up Poster', detail: 'Full page' },
  { id: '2-up', label: '2-Up Flyers', detail: 'Half-page × 2' },
  { id: '4-up', label: '4-Up Cards', detail: 'Quarter × 4' },
];

interface FlyerVectorPalette extends ArtworkPalette {
  mutedInk: string;
  promoBg: string;
  promoBorder: string;
  promoText: string;
  cutGuideStroke: string;
}

const THEME_PALETTES: Record<ThemeId, FlyerVectorPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    ink: '#111111',
    accentFill: '#FFFFFF',
    secondaryFill: '#F0F0F0',
    eyeWhite: '#FFFFFF',
    shadowFill: '#D4D4D4',
    mutedInk: '#444444',
    promoBg: '#FFFFFF',
    promoBorder: '#111111',
    promoText: '#111111',
    cutGuideStroke: '#888888',
  },
  'retro-diner': {
    pageFill: '#F5EED8',
    ink: '#325184',
    accentFill: '#F15349',
    secondaryFill: '#FBF6E6',
    eyeWhite: '#FFFFFF',
    shadowFill: '#325184',
    mutedInk: '#4A638E',
    promoBg: '#F15349',
    promoBorder: '#325184',
    promoText: '#FFFDF7',
    cutGuideStroke: '#7B8CA8',
  },
  'matcha-cafe': {
    pageFill: '#F4F2E9',
    ink: '#2D523A',
    accentFill: '#D46A4C',
    secondaryFill: '#DCE7DA',
    eyeWhite: '#FFFFFF',
    shadowFill: '#2D523A',
    mutedInk: '#4D6B57',
    promoBg: '#D46A4C',
    promoBorder: '#2D523A',
    promoText: '#FFFDF8',
    cutGuideStroke: '#7D9685',
  },
  'espresso-caramel': {
    pageFill: '#F7EFE4',
    ink: '#3B261D',
    accentFill: '#D47D2A',
    secondaryFill: '#EFE0CD',
    eyeWhite: '#FFFFFF',
    shadowFill: '#3B261D',
    mutedInk: '#6A4E40',
    promoBg: '#D47D2A',
    promoBorder: '#3B261D',
    promoText: '#FFFBF5',
    cutGuideStroke: '#8C7467',
  },
};

const ARTBOARD_W = 540;
const ARTBOARD_H = 720;
const CHECKER_COLS = 17;
const CHECKER_ROWS = 23;
const CHECKER_TILE_W = ARTBOARD_W / CHECKER_COLS;
const CHECKER_TILE_H = ARTBOARD_H / CHECKER_ROWS;

interface CheckerTile {
  x: number;
  y: number;
}

const CHECKER_TILES: CheckerTile[] = (() => {
  const tiles: CheckerTile[] = [];
  for (let row = 0; row < CHECKER_ROWS; row += 1) {
    for (let col = 0; col < CHECKER_COLS; col += 1) {
      const isEdge =
        row === 0 ||
        row === CHECKER_ROWS - 1 ||
        col === 0 ||
        col === CHECKER_COLS - 1;
      if (isEdge && (row + col) % 2 === 0) {
        tiles.push({
          x: Number((col * CHECKER_TILE_W).toFixed(2)),
          y: Number((row * CHECKER_TILE_H).toFixed(2)),
        });
      }
    }
  }
  return tiles;
})();

function fitHeadlineTopSize(text: string): number {
  const len = text.length;
  if (len <= 7) return 102;
  if (len <= 10) return 86;
  if (len <= 14) return 68;
  if (len <= 18) return 54;
  return 44;
}

function fitHeadlineBottomSize(text: string): number {
  const len = text.length;
  if (len <= 7) return 88;
  if (len <= 11) return 72;
  if (len <= 15) return 58;
  if (len <= 19) return 46;
  return 38;
}

function fitHoursSize(text: string): number {
  const len = text.length;
  if (len <= 20) return 26;
  if (len <= 26) return 22;
  if (len <= 32) return 18.5;
  return 15.5;
}

function fitAddressSize(text: string): number {
  const len = text.length;
  if (len <= 30) return 15.5;
  if (len <= 40) return 13.5;
  if (len <= 48) return 12;
  return 10.5;
}

function fitPromoSize(text: string): number {
  const len = text.length;
  if (len <= 22) return 13;
  if (len <= 32) return 11.5;
  return 10;
}

function fitExtraNoteSize(text: string): number {
  const len = text.length;
  if (len <= 34) return 12;
  if (len <= 44) return 10.5;
  return 9.5;
}

interface PosterArtworkProps {
  headlineTop: string;
  headlineBottom: string;
  promoText: string;
  hoursText: string;
  addressText: string;
  extraNote: string;
  illustration: IllustrationId;
  sideAccent: SideAccentId;
  borderStyle: BorderStyleId;
  palette: FlyerVectorPalette;
  isMultiUp: boolean;
}

function FlyerPosterUnit({
  headlineTop,
  headlineBottom,
  promoText,
  hoursText,
  addressText,
  extraNote,
  illustration,
  sideAccent,
  borderStyle,
  palette,
  isMultiUp,
}: PosterArtworkProps) {
  const topLine = headlineTop.trim();
  const bottomLine = headlineBottom.trim();
  const promo = promoText.trim();
  const hours = hoursText.trim();
  const address = addressText.trim();
  const note = extraNote.trim();

  const hasPromo = promo.length > 0;
  const hasNote = note.length > 0;

  const topFontSize = fitHeadlineTopSize(topLine || 'Coffee');
  const bottomFontSize = fitHeadlineBottomSize(bottomLine || 'To Go');
  const hoursFontSize = fitHoursSize(hours);
  const addressFontSize = fitAddressSize(address);
  const promoFontSize = fitPromoSize(promo);
  const noteFontSize = fitExtraNoteSize(note);

  const centerX = ARTBOARD_W / 2;

  // Dynamically balance vertical composition when optional Promo or Extra Note lines appear
  const topHeadlineY = hasPromo ? 132 : 144;
  const bottomHeadlineY = topLine
    ? topHeadlineY + Math.round(bottomFontSize * 0.92) + 4
    : hasPromo
      ? 168
      : 184;

  const promoPillY = bottomHeadlineY + 26;
  const promoWidth = Math.min(404, Math.max(186, promo.length * (promoFontSize * 0.78) + 42));

  const mascotY = hasPromo
    ? hasNote
      ? 400
      : 410
    : hasNote
      ? 382
      : 392;
  const mascotScale = hasPromo && hasNote ? 0.88 : hasPromo || hasNote ? 0.94 : 1.02;

  const hoursY = hasNote ? 586 : 604;
  const addressY = hours ? (hasNote ? 618 : 638) : hasNote ? 604 : 624;
  const noteY = 648;

  return (
    <g>
      {/* Flat Artboard Base Fill (crucial for multi-up card contrast) */}
      <rect
        x={0}
        y={0}
        width={ARTBOARD_W}
        height={ARTBOARD_H}
        fill={palette.pageFill}
      />

      {/* Outer Border Frame Variants */}
      {borderStyle === 'checkered' ? (
        <g>
          {CHECKER_TILES.map((tile, idx) => (
            <rect
              key={idx}
              x={tile.x}
              y={tile.y}
              width={Number((CHECKER_TILE_W + 0.15).toFixed(2))}
              height={Number((CHECKER_TILE_H + 0.15).toFixed(2))}
              fill={palette.ink}
            />
          ))}
        </g>
      ) : borderStyle === 'framed' ? (
        <g>
          <rect
            x={14}
            y={14}
            width={ARTBOARD_W - 28}
            height={ARTBOARD_H - 28}
            fill="none"
            stroke={palette.ink}
            strokeWidth={3}
          />
          <rect
            x={23}
            y={23}
            width={ARTBOARD_W - 46}
            height={ARTBOARD_H - 46}
            fill="none"
            stroke={palette.ink}
            strokeWidth={1.2}
          />
          {/* Subtle Corner Squares */}
          <rect x={14} y={14} width={9} height={9} fill={palette.ink} />
          <rect x={ARTBOARD_W - 23} y={14} width={9} height={9} fill={palette.ink} />
          <rect x={14} y={ARTBOARD_H - 23} width={9} height={9} fill={palette.ink} />
          <rect
            x={ARTBOARD_W - 23}
            y={ARTBOARD_H - 23}
            width={9}
            height={9}
            fill={palette.ink}
          />
        </g>
      ) : (
        /* Minimal corner registration accents */
        <g>
          <path
            d={`M 16 42 L 16 16 L 42 16 M ${ARTBOARD_W - 42} 16 L ${ARTBOARD_W - 16} 16 L ${ARTBOARD_W - 16} 42 M 16 ${ARTBOARD_H - 42} L 16 ${ARTBOARD_H - 16} L 42 ${ARTBOARD_H - 16} M ${ARTBOARD_W - 42} ${ARTBOARD_H - 16} L ${ARTBOARD_W - 16} ${ARTBOARD_H - 16} L ${ARTBOARD_W - 16} ${ARTBOARD_H - 42}`}
            fill="none"
            stroke={palette.ink}
            strokeWidth={isMultiUp ? 2.4 : 2}
            strokeLinecap="square"
          />
        </g>
      )}

      {/* Top Display Headline Lockup (PDF-safe Times Italic + Bold) */}
      {topLine ? (
        <text
          x={centerX}
          y={topHeadlineY}
          fill={palette.ink}
          fontFamily='"Times", Georgia, serif'
          fontStyle="italic"
          fontWeight={400}
          fontSize={topFontSize}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {topLine}
        </text>
      ) : null}

      {bottomLine ? (
        <text
          x={centerX}
          y={bottomHeadlineY}
          fill={palette.ink}
          fontFamily='"Times", Georgia, serif'
          fontWeight={700}
          fontSize={bottomFontSize}
          letterSpacing={1.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {bottomLine}
        </text>
      ) : null}

      {/* Optional Promo Callout Ribbon */}
      {hasPromo ? (
        <g>
          <rect
            x={centerX - promoWidth / 2}
            y={promoPillY}
            width={promoWidth}
            height={30}
            rx={6}
            fill={palette.promoBg}
            stroke={palette.promoBorder}
            strokeWidth={2}
          />
          <text
            x={centerX}
            y={promoPillY + 19.5}
            fill={palette.promoText}
            fontFamily='"Helvetica", Arial, sans-serif'
            fontWeight={700}
            fontSize={promoFontSize}
            letterSpacing={1.8}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {promo.toUpperCase()}
          </text>
        </g>
      ) : null}

      {/* Center Retro Vector Mascot + Symmetric Flanking Side Accents */}
      <SideAccentGraphic
        accent={sideAccent}
        palette={palette}
        x={108}
        y={mascotY + 14}
        scale={mascotScale * 0.92}
      />
      <SideAccentGraphic
        accent={sideAccent}
        palette={palette}
        x={ARTBOARD_W - 108}
        y={mascotY + 14}
        flipX
        scale={mascotScale * 0.92}
      />
      <CenterCoffeeArtwork
        illustration={illustration}
        palette={palette}
        x={centerX}
        y={mascotY}
        scale={mascotScale}
      />

      {/* Bottom Schedule, Address & Optional Extra Info */}
      {hours ? (
        <text
          x={centerX}
          y={hoursY}
          fill={palette.ink}
          fontFamily='"Helvetica", Arial, sans-serif'
          fontWeight={400}
          fontSize={hoursFontSize}
          letterSpacing={3.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {hours.toUpperCase()}
        </text>
      ) : null}

      {address ? (
        <text
          x={centerX}
          y={addressY}
          fill={palette.ink}
          fontFamily='"Helvetica", Arial, sans-serif'
          fontWeight={400}
          fontSize={addressFontSize}
          letterSpacing={2.2}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {address.toUpperCase()}
        </text>
      ) : null}

      {hasNote ? (
        <text
          x={centerX}
          y={noteY}
          fill={palette.mutedInk}
          fontFamily='"Helvetica", Arial, sans-serif'
          fontWeight={700}
          fontSize={noteFontSize}
          letterSpacing={1.4}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {note.toUpperCase()}
        </text>
      ) : null}
    </g>
  );
}

export interface CoffeeFlyerCanvasProps {
  headlineTop: string;
  headlineBottom: string;
  promoText: string;
  hoursText: string;
  addressText: string;
  extraNote: string;
  illustration: IllustrationId;
  sideAccent: SideAccentId;
  borderStyle: BorderStyleId;
  layoutMode: LayoutModeId;
  showCutGuides: boolean;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

export function CoffeeFlyerCanvas({
  headlineTop,
  headlineBottom,
  promoText,
  hoursText,
  addressText,
  extraNote,
  illustration,
  sideAccent,
  borderStyle,
  layoutMode,
  showCutGuides,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: CoffeeFlyerCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const innerX = marginPt;
  const innerY = marginPt;
  const innerW = widthPt - marginPt * 2;
  const innerH = heightPt - marginPt * 2;
  const midX = widthPt / 2;
  const midY = heightPt / 2;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  // Imposition transform slots computed cleanly inside the 36 pt safe margin
  const posterSlots: { key: string; transform: string }[] = (() => {
    if (layoutMode === '1-up') {
      const scale = Math.min(innerW / ARTBOARD_W, innerH / ARTBOARD_H);
      return [
        {
          key: 'single',
          transform: `translate(${midX.toFixed(2)}, ${midY.toFixed(2)}) scale(${scale.toFixed(5)}) translate(${-ARTBOARD_W / 2}, ${-ARTBOARD_H / 2})`,
        },
      ];
    }

    if (layoutMode === '2-up') {
      const gutter = 18;
      const cellH = (innerH - gutter) / 2;
      // Rotate -90 deg so each half-sheet yields a full-size portrait flyer after 1 horizontal cut
      const scale = Math.min((innerW - 6) / ARTBOARD_H, (cellH - 6) / ARTBOARD_W);
      const topCenterY = innerY + cellH / 2;
      const bottomCenterY = innerY + cellH + gutter + cellH / 2;
      return [
        {
          key: 'top',
          transform: `translate(${midX.toFixed(2)}, ${topCenterY.toFixed(2)}) rotate(-90) scale(${scale.toFixed(5)}) translate(${-ARTBOARD_W / 2}, ${-ARTBOARD_H / 2})`,
        },
        {
          key: 'bottom',
          transform: `translate(${midX.toFixed(2)}, ${bottomCenterY.toFixed(2)}) rotate(-90) scale(${scale.toFixed(5)}) translate(${-ARTBOARD_W / 2}, ${-ARTBOARD_H / 2})`,
        },
      ];
    }

    // 4-up upright 2×2 mini handout cards
    const gutter = 18;
    const cellW = (innerW - gutter) / 2;
    const cellH = (innerH - gutter) / 2;
    const scale = Math.min((cellW - 4) / ARTBOARD_W, (cellH - 4) / ARTBOARD_H);
    const leftCX = innerX + cellW / 2;
    const rightCX = innerX + cellW + gutter + cellW / 2;
    const topCY = innerY + cellH / 2;
    const bottomCY = innerY + cellH + gutter + cellH / 2;

    return [
      { key: 'tl', cx: leftCX, cy: topCY },
      { key: 'tr', cx: rightCX, cy: topCY },
      { key: 'bl', cx: leftCX, cy: bottomCY },
      { key: 'br', cx: rightCX, cy: bottomCY },
    ].map((slot) => ({
      key: slot.key,
      transform: `translate(${slot.cx.toFixed(2)}, ${slot.cy.toFixed(2)}) scale(${scale.toFixed(5)}) translate(${-ARTBOARD_W / 2}, ${-ARTBOARD_H / 2})`,
    }));
  })();

  const accessibleTitle = [headlineTop.trim(), headlineBottom.trim()]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      key={paper.id}
      className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
    >
      <svg
        ref={(el) => onRegisterSvg(0, el)}
        xmlns="http://www.w3.org/2000/svg"
        width={widthPt}
        height={heightPt}
        viewBox={`0 0 ${widthPt} ${heightPt}`}
        preserveAspectRatio="xMidYMid meet"
        className="w-full h-auto block"
        role="img"
        aria-label={`${accessibleTitle || 'Coffee Flyer'} printable vector sheet (${layoutMode}, ${paper.shortLabel})`}
      >
        {/* Full-bleed flat paper background */}
        <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

        {/* Imposed Vector Flyer Units */}
        {posterSlots.map((slot) => (
          <g key={slot.key} transform={slot.transform}>
            <FlyerPosterUnit
              headlineTop={headlineTop}
              headlineBottom={headlineBottom}
              promoText={promoText}
              hoursText={hoursText}
              addressText={addressText}
              extraNote={extraNote}
              illustration={illustration}
              sideAccent={sideAccent}
              borderStyle={borderStyle}
              palette={palette}
              isMultiUp={layoutMode !== '1-up'}
            />
          </g>
        ))}

        {/* Optional Multi-Up Dashed Cut Guides */}
        {showCutGuides && layoutMode === '2-up' ? (
          <g>
            <line
              x1={innerX - 10}
              y1={midY}
              x2={innerX + innerW + 10}
              y2={midY}
              stroke={palette.cutGuideStroke}
              strokeWidth={0.8}
              strokeDasharray="5 4"
            />
          </g>
        ) : null}

        {showCutGuides && layoutMode === '4-up' ? (
          <g>
            <line
              x1={innerX - 10}
              y1={midY}
              x2={innerX + innerW + 10}
              y2={midY}
              stroke={palette.cutGuideStroke}
              strokeWidth={0.8}
              strokeDasharray="5 4"
            />
            <line
              x1={midX}
              y1={innerY - 10}
              x2={midX}
              y2={innerY + innerH + 10}
              stroke={palette.cutGuideStroke}
              strokeWidth={0.8}
              strokeDasharray="5 4"
            />
          </g>
        ) : null}

        {/* Conditional Free-Tier Footer Credit (Free themes only when hostTier !== 'pro') */}
        {showFreeWatermark ? (
          <text
            x={midX}
            y={heightPt - 14}
            fill="#888888"
            fontFamily='"Helvetica", Arial, sans-serif'
            fontSize={8}
            fontWeight={400}
            letterSpacing={0.5}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            PrintReadyTool.com
          </text>
        ) : null}
      </svg>
    </div>
  );
}
