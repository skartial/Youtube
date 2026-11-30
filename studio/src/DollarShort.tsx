import React from 'react';
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig, Sequence} from 'remotion';
import {Captions, Word} from './Captions';

export type Slice = {label: string; amount: number; color: string};
export type Props = {
  title: string; price: number; emoji: string; note: string; slices: Slice[]; punchline: string;
  sources?: string[]; audio?: string; words?: Word[];
  // Optional voiceover cue points, in seconds: when each slice is spoken, when the punchline starts, when speech ends.
  cues?: {slices: number[]; punch: number; end: number};
};

export const PER = 45, INTRO = 90, OUTRO = 120, FPS = 30;
export const durationFor = (p: Props) =>
  p.cues ? Math.round(p.cues.end * FPS) + 60 : INTRO + p.slices.length * PER + 75 + OUTRO;

// Frame timeline: from voiceover cues when present, otherwise the fixed beat.
const timeline = (p: Props) => {
  if (!p.cues) {
    const len = p.slices.length * PER + 75;
    return {intro: INTRO, starts: p.slices.map((_, i) => i * PER), punch: INTRO + len};
  }
  const intro = Math.round(p.cues.slices[0] * FPS);
  return {intro, starts: p.cues.slices.map((s) => Math.round(s * FPS) - intro), punch: Math.round(p.cues.punch * FPS)};
};

const money = (v: number, ref: number) => ref >= 100 ? `$${v.toLocaleString('en-US', {maximumFractionDigits: 0})}` : ref >= 2 ? `$${v.toFixed(2)}` : v < 1 ? `${(v * 100).toFixed(1).replace(/\.0$/, '')}¢` : `$${v.toFixed(2)}`;

const useWide = () => { const {width, height} = useVideoConfig(); return width > height; };

const Intro: React.FC<{p: Props}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wide = useWide();
  const pop = spring({frame: f, fps, config: {damping: 10}});
  const shake = Math.sin(f / 3) * interpolate(f, [0, 30], [8, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: wide ? 20 : 40}}>
      <div style={{fontSize: wide ? 200 : 300, transform: `scale(${pop}) rotate(${shake}deg)`}}>{p.emoji}</div>
      <div style={{fontSize: wide ? 150 : 180, fontWeight: 900, color: '#fff', transform: `scale(${pop})`}}>{money(p.price, p.price)}</div>
      <div style={{fontSize: wide ? 56 : 64, color: '#bbb', fontWeight: 700, opacity: interpolate(f, [20, 40], [0, 1], {extrapolateRight: 'clamp'}), textAlign: 'center', padding: '0 80px'}}>{p.title}</div>
    </AbsoluteFill>
  );
};

const Breakdown: React.FC<{p: Props; starts: number[]}> = ({p, starts}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wide = useWide();
  const max = Math.max(...p.slices.map((s) => s.amount));
  const shown = p.slices.filter((_, i) => f >= starts[i]);
  const remaining = p.price - shown.reduce((a, s) => a + s.amount, 0);
  const n = p.slices.length;
  const fs = wide ? (n > 6 ? 34 : 44) : (n > 7 ? 44 : 52);
  const bar = wide ? (n > 6 ? 22 : 34) : (n > 7 ? 34 : 46);
  return (
    <AbsoluteFill style={{padding: wide ? '70px 140px' : '160px 70px', flexDirection: 'column', gap: wide ? 16 : 30}}>
      <div style={{fontSize: wide ? 56 : 70, color: '#fff', fontWeight: 900, marginBottom: wide ? 10 : 30}}>
        {p.emoji} {money(Math.max(remaining, 0), p.price)} <span style={{color: '#777', fontSize: wide ? 36 : 44}}>left to explain</span>
      </div>
      {p.slices.map((s, i) => {
        const local = f - starts[i];
        if (local < 0) return null;
        const g = spring({frame: local, fps, config: {damping: 14}});
        const count = interpolate(local, [0, 25], [0, s.amount], {extrapolateRight: 'clamp'});
        return (
          <div key={s.label} style={{opacity: g, transform: `translateX(${(1 - g) * -200}px)`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: fs, fontWeight: 800, color: '#fff'}}>
              <span>{s.label}</span><span style={{color: s.color}}>{money(count, p.price)}</span>
            </div>
            <div style={{height: bar, borderRadius: bar / 2, background: '#2A2D35', marginTop: 8}}>
              <div style={{height: '100%', width: `${Math.max((s.amount / max) * 100 * g, 1)}%`, background: s.color, borderRadius: bar / 2}} />
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', bottom: wide ? 30 : 90, left: wide ? 140 : 70, right: 70, fontSize: wide ? 22 : 28, color: '#666'}}>{p.note}</div>
    </AbsoluteFill>
  );
};

const Punch: React.FC<{p: Props}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const wide = useWide();
  const s = spring({frame: f, fps, config: {damping: 8}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 80}}>
      <div style={{fontSize: wide ? 96 : 110, fontWeight: 900, color: '#FFD166', textAlign: 'center', transform: `scale(${s})`, lineHeight: 1.1}}>{p.punchline}</div>
      <div style={{marginTop: 60, fontSize: 48, color: '#aaa', opacity: interpolate(f, [30, 50], [0, 1], {extrapolateRight: 'clamp'})}}>Follow for more money trails 💸</div>
    </AbsoluteFill>
  );
};

export const DollarShort: React.FC<Props> = (p) => {
  const wide = useWide();
  const t = timeline(p);
  return (
    <AbsoluteFill style={{background: '#14161B', fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif'}}>
      <Sequence durationInFrames={t.intro}><Intro p={p} /></Sequence>
      <Sequence from={t.intro} durationInFrames={t.punch - t.intro}><Breakdown p={p} starts={t.starts} /></Sequence>
      <Sequence from={t.punch}><Punch p={p} /></Sequence>
      {p.audio ? <Audio src={staticFile(p.audio)} /> : null}
      {p.words ? <Captions words={p.words} bottom={wide ? 60 : 380} size={wide ? 52 : 64} /> : null}
    </AbsoluteFill>
  );
};
