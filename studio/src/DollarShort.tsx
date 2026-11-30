import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Sequence} from 'remotion';

export type Slice = {label: string; amount: number; color: string};
export type Props = {title: string; price: number; emoji: string; note: string; slices: Slice[]; punchline: string};
export const dollarSchema = null;

const BG = '#14161B';
const font = 'Inter, "Helvetica Neue", Arial, sans-serif';

const Intro: React.FC<{p: Props}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pop = spring({frame: f, fps, config: {damping: 10}});
  const shake = Math.sin(f / 3) * interpolate(f, [0, 30], [8, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', gap: 40}}>
      <div style={{fontSize: 300, transform: `scale(${pop}) rotate(${shake}deg)`}}>{p.emoji}</div>
      <div style={{fontSize: 180, fontWeight: 900, color: '#fff', transform: `scale(${pop})`}}>${p.price.toFixed(2)}</div>
      <div style={{fontSize: 64, color: '#bbb', fontWeight: 700, opacity: interpolate(f, [20, 40], [0, 1], {extrapolateRight: 'clamp'}), textAlign: 'center', padding: '0 80px'}}>
        {p.title}
      </div>
    </AbsoluteFill>
  );
};

const Breakdown: React.FC<{p: Props}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const per = 45;
  const max = Math.max(...p.slices.map((s) => s.amount));
  const shown = p.slices.filter((_, i) => f >= i * per);
  const remaining = p.price - shown.reduce((a, s) => a + s.amount, 0);
  return (
    <AbsoluteFill style={{padding: '160px 70px', flexDirection: 'column', gap: 34}}>
      <div style={{fontSize: 70, color: '#fff', fontWeight: 900, marginBottom: 30}}>
        {p.emoji} ${Math.max(remaining, 0).toFixed(2)} <span style={{color: '#777', fontSize: 44}}>left to explain</span>
      </div>
      {p.slices.map((s, i) => {
        const local = f - i * per;
        if (local < 0) return null;
        const g = spring({frame: local, fps, config: {damping: 14}});
        const count = interpolate(local, [0, 25], [0, s.amount], {extrapolateRight: 'clamp'});
        return (
          <div key={s.label} style={{opacity: g, transform: `translateX(${(1 - g) * -200}px)`}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 52, fontWeight: 800, color: '#fff'}}>
              <span>{s.label}</span><span style={{color: s.color}}>${count.toFixed(2)}</span>
            </div>
            <div style={{height: 46, borderRadius: 23, background: '#2A2D35', marginTop: 10}}>
              <div style={{height: '100%', width: `${(s.amount / max) * 100 * g}%`, background: s.color, borderRadius: 23}} />
            </div>
          </div>
        );
      })}
      <div style={{position: 'absolute', bottom: 90, left: 70, fontSize: 30, color: '#666'}}>{p.note}</div>
    </AbsoluteFill>
  );
};

const Punch: React.FC<{p: Props}> = ({p}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f, fps, config: {damping: 8}});
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', padding: 80}}>
      <div style={{fontSize: 110, fontWeight: 900, color: '#FFD166', textAlign: 'center', transform: `scale(${s})`, lineHeight: 1.1}}>{p.punchline}</div>
      <div style={{marginTop: 60, fontSize: 48, color: '#aaa', opacity: interpolate(f, [30, 50], [0, 1], {extrapolateRight: 'clamp'})}}>Follow for more money trails 💸</div>
    </AbsoluteFill>
  );
};

export const DollarShort: React.FC<Props> = (p) => {
  const breakdownLen = p.slices.length * 45 + 75;
  return (
    <AbsoluteFill style={{background: BG, fontFamily: font}}>
      <Sequence durationInFrames={90}><Intro p={p} /></Sequence>
      <Sequence from={90} durationInFrames={breakdownLen}><Breakdown p={p} /></Sequence>
      <Sequence from={90 + breakdownLen}><Punch p={p} /></Sequence>
    </AbsoluteFill>
  );
};
