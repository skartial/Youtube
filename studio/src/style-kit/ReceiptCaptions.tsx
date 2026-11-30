import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {INK, MONO, PINK} from './style';

// Word timings in seconds — from ElevenLabs speech-with-timestamps or transcription.
export type Word = {text: string; start: number; end: number};

// Receipt-tape captions: monospace uppercase on a torn paper strip; the spoken word gets a pink highlighter swipe.
export const ReceiptCaptions: React.FC<{words: Word[]; top: number; size: number; width: number}> = ({words, top, size, width}) => {
  const f = useCurrentFrame();
  const t = f / useVideoConfig().fps;
  const idx = words.findIndex((w) => t >= w.start && t < w.end + 0.25);
  if (idx < 0) return null;
  // Chunks of up to 3 words that never cross a sentence end (. ? !), so a caption never mixes two sentences.
  let s = 0;
  for (let i = 0, n = 0; i <= idx; i++, n++) {
    if (n === 3 || (i > 0 && /[.?!]$/.test(words[i - 1].text))) { s = i; n = 0; }
  }
  let e = s;
  while (e < words.length && e - s < 3 && !(e > s && /[.?!]$/.test(words[e - 1].text))) e++;
  const chunk = words.slice(s, e);
  const cur = words[idx];
  const swipe = interpolate(t, [cur.start, cur.start + 0.12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const tooth = 'polygon(' + Array.from({length: 41}, (_, i) => `${i * 2.5}% ${i % 2 ? 0 : 10}px`).join(',') + ', 100% 100%, 0 100%)';
  return (
    <AbsoluteFill style={{alignItems: 'center', top}}>
      <div style={{
        width, background: '#FFFDF7', clipPath: tooth, padding: `${size * 0.55}px ${size * 0.5}px ${size * 0.4}px`,
        boxShadow: '0 6px 0 rgba(29,43,83,.12)', textAlign: 'center', fontFamily: MONO, fontWeight: 700,
        fontSize: size, color: INK, textTransform: 'uppercase', letterSpacing: -1, lineHeight: 1.25,
      }}>
        {chunk.map((w, i) => (
          <span key={s + i} style={{position: 'relative', display: 'inline-block', margin: `0 ${size * 0.22}px`}}>
            {s + i === idx ? (
              <span style={{position: 'absolute', left: -6, right: -6, top: '18%', bottom: '8%', background: PINK, opacity: 0.55,
                transformOrigin: 'left', transform: `scaleX(${swipe}) skewX(-8deg)`}} />
            ) : null}
            <span style={{position: 'relative'}}>{w.text.replace(/[,]/g, '')}</span>
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
