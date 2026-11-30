import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

// Word timings in seconds — from ElevenLabs speech-with-timestamps or transcription.
export type Word = {text: string; start: number; end: number};

export const Captions: React.FC<{words: Word[]; bottom: number; size: number}> = ({words, bottom, size}) => {
  const t = useCurrentFrame() / useVideoConfig().fps;
  const idx = words.findIndex((w) => t >= w.start && t < w.end + 0.25);
  if (idx < 0) return null;
  const s = Math.floor(idx / 4) * 4; // 4-word chunks
  const chunk = words.slice(s, s + 4);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: bottom}}>
      <div style={{background: 'rgba(0,0,0,.65)', borderRadius: 24, padding: '14px 32px', fontSize: size, fontWeight: 900, textAlign: 'center'}}>
        {chunk.map((w, i) => (
          <span key={i} style={{color: s + i === idx ? '#FFD166' : '#fff', marginRight: 16}}>{w.text}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
