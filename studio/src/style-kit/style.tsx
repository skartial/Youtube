import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {loadFont as loadAnton} from '@remotion/google-fonts/Anton';
import {loadFont as loadMono} from '@remotion/google-fonts/SpaceMono';

// Visual identity: risograph print on paper. Two-ink offset text, grain, receipt typography.
export const HEAD = loadAnton('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;
export const MONO = loadMono('normal', {weights: ['400', '700'], subsets: ['latin']}).fontFamily;

export const PAPER = '#F2ECDF';
export const INK = '#1D2B53'; // dark navy "black" ink
export const BLUE = '#1F6FD1';
export const PINK = '#FF4FA3';

// Riso ink palette for ledger rows, in order.
export const INKS = ['#FF4FA3', '#1F6FD1', '#00A95C', '#FF7A2F', '#7A5BC7', '#E8B400', '#00A3A8', '#D9343C'];

// Two-ink misregistered text: a pink layer offset under a multiplied top ink.
export const Riso: React.FC<{children: React.ReactNode; top?: string; under?: string; off?: number; style?: React.CSSProperties}> = ({
  children, top = INK, under = PINK, off = 4, style,
}) => (
  <span style={{position: 'relative', display: 'inline-block', whiteSpace: 'nowrap', ...style}}>
    <span style={{color: under, position: 'absolute', left: off, top: off * 0.6, whiteSpace: 'nowrap'}} aria-hidden>{children}</span>
    <span style={{color: top, position: 'relative', mixBlendMode: 'multiply'}}>{children}</span>
  </span>
);

// Paper texture: animated grain (boils every 2 frames) plus a soft vignette.
// Pre-made grain textures (public/texture/grain{0,1,2}.png) cycled every 2 frames — much cheaper than a live SVG noise filter.
export const Paper: React.FC = () => {
  const seed = Math.floor(useCurrentFrame() / 2) % 3;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <Img src={staticFile(`texture/grain${seed}.png`)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', mixBlendMode: 'multiply', opacity: 0.28, imageRendering: 'pixelated'}} />
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(60,40,20,.18) 100%)'}} />
    </AbsoluteFill>
  );
};
