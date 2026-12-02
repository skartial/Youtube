import React from 'react';
import {AbsoluteFill, Audio, Img, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HEAD, INK, INKS, MONO, PAPER, PINK, BLUE, Paper, Riso} from './style-kit/style';
import {ReceiptCaptions} from './style-kit/ReceiptCaptions';
import type {Word} from './Captions';
import {loadFont as loadScript} from '@remotion/google-fonts/PinyonScript';

const SCRIPT = loadScript('normal', {weights: ['400'], subsets: ['latin']}).fontFamily;

// ---------- data model ----------
export type Scene =
  | {type: 'image'; src: string}
  | {type: 'glass'; coinAt?: number}
  | {type: 'pen'; text: string}
  | {type: 'grave'; name: string; years: string; piecesAt?: number}
  | {type: 'leaves'; word: string; strikeAt?: number}
  | {type: 'counter'; value: number; suffix?: string};
export type Note = {at: number; text: string; slot?: 0 | 1 | 2};
export type Stamp = {at: number; text: string; kind: 'ban' | 'record' | 'legend'};
// Camera shot on an image beat: focus point (x,y in frame px) and zoom, starting at `at` seconds.
export type Shot = {at: number; x: number; y: number; z: number};
export type Beat = {at: number; scene: Scene; date?: string; headline: string; notes?: Note[]; stamp?: Stamp; shots?: Shot[]};
export type Sfx = {at: number; name: string; volume?: number};
export type StoryProps = {
  series: string; number: number; title: string; audio?: string; words?: Word[];
  beats: Beat[]; end: number; next?: string; sources?: string[];
  // Cold-open hook played before the story; all other times stay relative to the main narration.
  hook?: {audio: string; text: string; dur: number};
  music?: {src: string; volume?: number};
  sfx?: Sfx[]; // episode-specific cues (main-narration seconds); files at public/sfx/<name>.mp3
  punches?: number[]; // zoom punches on keywords (main-narration seconds)
};
export const storyDuration = (p: StoryProps, fps = 30) => Math.ceil(((p.hook?.dur ?? 0) + p.end + 3) * fps);

// ---------- layout (vertical 1080x1920) ----------
const FX = 60, FY = 230, FW = 960, FH = 760;

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

// ---------- code-drawn scenes (SVG, 960x760) ----------
const GlassScene: React.FC<{t: number; coinAt?: number}> = ({t, coinAt}) => {
  const {fps} = useVideoConfig();
  const coin = coinAt === undefined ? 1 : spring({frame: Math.max(0, (t - coinAt) * fps), fps, config: {damping: 9}});
  const bubbles = Array.from({length: 14}, (_, i) => {
    const speed = 40 + (i * 37) % 50, x = 400 + ((i * 53) % 160), phase = (i * 0.37) % 1;
    const y = 560 - (((t * speed) / 300 + phase) % 1) * 330;
    return <circle key={i} cx={x} cy={y} r={4 + (i % 4) * 2} fill={PAPER} opacity={0.85} />;
  });
  return (
    <svg viewBox="0 0 960 760" width={FW} height={FH}>
      <rect x={0} y={600} width={960} height={160} fill={BLUE} opacity={0.85} />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 97) % 960} cy={630 + ((i * 41) % 110)} r={3} fill={PAPER} opacity={0.5} />)}
      <path d="M 370 190 L 590 190 L 560 600 L 400 600 Z" fill={INK} opacity={0.9} />
      <path d="M 370 190 L 590 190 L 584 250 L 376 250 Z" fill={PINK} opacity={0.8} style={{mixBlendMode: 'multiply'}} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={410 + i * 45} y1={260} x2={420 + i * 38} y2={590} stroke={BLUE} strokeWidth={6} opacity={0.6} />)}
      {bubbles}
      <g transform={`translate(720 560) scale(${coin})`}>
        <circle r={78} fill={PINK} />
        <circle r={64} fill="none" stroke={PAPER} strokeWidth={5} strokeDasharray="6 8" />
        <text textAnchor="middle" dy={26} fontFamily={HEAD} fontSize={78} fill={PAPER}>5¢</text>
      </g>
    </svg>
  );
};

// A name written out in calligraphy (generic script font, not a brand logo), revealed left to right with a pen nib.
const PenScene: React.FC<{t: number; text: string}> = ({t, text}) => {
  const draw = ease(t, 0.3, 2.4);
  const nibX = 110 + 760 * draw, nibY = 380 + Math.sin(t * 22) * 40;
  return (
    <svg viewBox="0 0 960 760" width={FW} height={FH}>
      <defs><clipPath id="penReveal"><rect x={0} y={0} width={110 + 780 * draw} height={760} /></clipPath></defs>
      <rect x={40} y={40} width={880} height={680} fill="#FFFDF7" />
      {Array.from({length: 13}, (_, i) => <line key={i} x1={40} x2={920} y1={100 + i * 50} y2={100 + i * 50} stroke={BLUE} strokeWidth={2} opacity={0.35} />)}
      <line x1={110} x2={110} y1={40} y2={720} stroke={PINK} strokeWidth={4} opacity={0.7} />
      <g clipPath="url(#penReveal)">
        <text x={486} y={446} textAnchor="middle" fontFamily={SCRIPT} fontSize={210} fill={PINK} opacity={0.7}>{text}</text>
        <text x={480} y={440} textAnchor="middle" fontFamily={SCRIPT} fontSize={210} fill={INK} style={{mixBlendMode: 'multiply'}}>{text}</text>
        <path d="M 150 520 C 380 610, 640 600, 840 510" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </g>
      {draw > 0 && draw < 1 ? (
        <g transform={`translate(${nibX} ${nibY}) rotate(35)`}>
          <rect x={-8} y={-190} width={16} height={170} fill={BLUE} />
          <path d="M -12 -20 L 12 -20 L 0 14 Z" fill={INK} />
        </g>
      ) : null}
    </svg>
  );
};

const GraveScene: React.FC<{t: number; name: string; years: string; piecesAt?: number}> = ({t, name, years, piecesAt}) => {
  const fall = piecesAt === undefined ? 0 : Math.max(0, t - piecesAt);
  return (
    <svg viewBox="0 0 960 760" width={FW} height={FH}>
      <rect x={0} y={640} width={960} height={120} fill={INKS[2]} opacity={0.55} />
      <path d="M 300 640 L 300 260 Q 300 140 480 140 Q 660 140 660 260 L 660 640 Z" fill={BLUE} opacity={0.9} />
      <path d="M 300 640 L 300 260 Q 300 140 480 140 Q 660 140 660 260 L 660 640 Z" fill={PINK} opacity={0.35} transform="translate(8 6)" style={{mixBlendMode: 'multiply'}} />
      <text x={480} y={330} textAnchor="middle" fontFamily={HEAD} fontSize={52} fill={PAPER}>{name}</text>
      <text x={480} y={410} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={40} fill={PAPER}>{years}</text>
      {piecesAt !== undefined && Array.from({length: 6}, (_, i) => {
        const x = 120 + i * 140 + Math.sin(fall * 2 + i) * 30, y = -80 + fall * (180 + i * 25), r = fall * (60 + i * 30) * (i % 2 ? 1 : -1);
        return <rect key={i} x={x} y={y} width={90} height={110} fill="#FFFDF7" stroke={INK} strokeWidth={3} transform={`rotate(${r} ${x + 45} ${y + 55})`} />;
      })}
    </svg>
  );
};

const LeavesScene: React.FC<{t: number; word: string; strikeAt?: number}> = ({t, word, strikeAt}) => {
  const strike = strikeAt === undefined ? 0 : ease(t, strikeAt, strikeAt + 0.35);
  return (
    <svg viewBox="0 0 960 760" width={FW} height={FH}>
      {Array.from({length: 16}, (_, i) => {
        const x = ((i * 131) % 700) - 80 + t * (160 + (i % 5) * 60), y = 80 + ((i * 89) % 600) + Math.sin(t * 2 + i) * 30;
        return <ellipse key={i} cx={x} cy={y} rx={46} ry={20} fill={i % 2 ? INKS[2] : PINK} opacity={0.8} transform={`rotate(${t * 90 + i * 40} ${x} ${y})`} />;
      })}
      <text x={480} y={430} textAnchor="middle" fontFamily={HEAD} fontSize={170} fill={INK}>{word}</text>
      <line x1={110} x2={110 + 740 * strike} y1={370} y2={370} stroke={PINK} strokeWidth={28} strokeLinecap="round" />
    </svg>
  );
};

const CounterScene: React.FC<{t: number; value: number; suffix?: string}> = ({t, value, suffix}) => {
  const k = ease(t, 0.1, 1.6);
  const v = Math.round(value * (1 - Math.pow(1 - k, 3)));
  const cans = Math.floor(k * 120);
  return (
    <svg viewBox="0 0 960 760" width={FW} height={FH}>
      {Array.from({length: cans}, (_, i) => (
        <rect key={i} x={40 + (i % 15) * 59} y={60 + Math.floor(i / 15) * 80} width={40} height={64} rx={8} fill={i % 3 ? PINK : BLUE} opacity={0.35} />
      ))}
      <text x={480} y={420} textAnchor="middle" fontFamily={HEAD} fontSize={150} fill={INK}>{v.toLocaleString('en-US')}{suffix ?? ''}</text>
    </svg>
  );
};

// ---------- overlays ----------
const DateStamp: React.FC<{text: string; local: number}> = ({text, local}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: local, fps, config: {damping: 11, mass: 0.6}});
  return (
    <div style={{position: 'absolute', left: FX - 20, top: FY - 110, transform: `rotate(-7deg) scale(${2 - s})`, opacity: s,
      fontFamily: HEAD, fontSize: 170, lineHeight: 1}}>
      <Riso top={BLUE} under={PINK} off={7}>{text}</Riso>
    </div>
  );
};

const NOTE_SLOTS = [{right: 40, top: FY + 70, rot: 4}, {left: 40, top: FY + FH - 120, rot: -3}, {right: 60, top: FY + FH - 230, rot: -5}];
const Sticky: React.FC<{text: string; local: number; slot: number}> = ({text, local, slot}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: local, fps, config: {damping: 12}});
  const pos = NOTE_SLOTS[slot % NOTE_SLOTS.length];
  return (
    <div style={{position: 'absolute', ...pos, transform: `rotate(${pos.rot}deg) translateY(${(1 - s) * 40}px)`, opacity: s,
      background: '#FFFDF7', padding: '16px 26px', fontFamily: MONO, fontWeight: 700, fontSize: 40, color: INK,
      textTransform: 'uppercase', boxShadow: '0 6px 0 rgba(29,43,83,.18)'}}>
      <div style={{position: 'absolute', top: -16, left: '38%', width: 90, height: 30, background: PINK, opacity: 0.55, transform: 'rotate(-4deg)'}} />
      {text}
    </div>
  );
};

const StampOverlay: React.FC<{stamp: Stamp; local: number}> = ({stamp, local}) => {
  const {fps} = useVideoConfig();
  const s = spring({frame: local, fps, config: {damping: 9, mass: 0.5}});
  const color = stamp.kind === 'record' ? INKS[2] : PINK;
  return (
    <AbsoluteFill style={{left: FX, top: FY, width: FW, height: FH, justifyContent: 'center', alignItems: 'center'}}>
      {stamp.kind === 'ban' ? (
        <svg width={FW} height={FH} style={{position: 'absolute', opacity: s}}>
          <line x1={60} y1={60} x2={60 + (FW - 120) * s} y2={60 + (FH - 120) * s} stroke={PINK} strokeWidth={34} strokeLinecap="round" opacity={0.85} />
          <line x1={FW - 60} y1={60} x2={FW - 60 - (FW - 120) * s} y2={60 + (FH - 120) * s} stroke={PINK} strokeWidth={34} strokeLinecap="round" opacity={0.85} />
        </svg>
      ) : null}
      <div style={{transform: `rotate(-9deg) scale(${2.2 - 1.2 * s})`, opacity: s, border: `10px solid ${color}`, padding: '10px 34px',
        fontFamily: HEAD, fontSize: 120, color, background: 'rgba(242,236,223,.82)', letterSpacing: 4}}>
        {stamp.text}
      </div>
    </AbsoluteFill>
  );
};

const Headline: React.FC<{text: string; local: number}> = ({text, local}) => {
  const words = text.split(' ');
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: FY + FH + 40, textAlign: 'center', fontFamily: HEAD, fontSize: 104, lineHeight: 1.02, textTransform: 'uppercase'}}>
      {words.map((w, i) => {
        const k = ease(local, i * 2, i * 2 + 8);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: 22, transform: `translateY(${(1 - k) * 60}px)`, opacity: k}}>
            <Riso top={INK} under={i % 2 ? BLUE : PINK} off={4}>{w}</Riso>
          </span>
        );
      })}
    </div>
  );
};

// ---------- camera for image beats ----------
// Moves between shots with a quick spring (reads as a punchy camera move), plus a slow drift within each shot.
const camera = (shots: Shot[], tm: number, fps: number) => {
  let i = 0;
  shots.forEach((s, k) => { if (tm >= s.at) i = k; });
  const cur = shots[i], prev = shots[Math.max(0, i - 1)];
  const k = i === 0 ? 1 : spring({frame: Math.round((tm - cur.at) * fps), fps, config: {damping: 18, mass: 0.6}});
  const z = (prev.z + (cur.z - prev.z) * k) * (1 + (tm - cur.at) * 0.008);
  const x = prev.x + (cur.x - prev.x) * k, y = prev.y + (cur.y - prev.y) * k;
  const tx = Math.min(0, Math.max(FW - FW * z, FW / 2 - x * z));
  const ty = Math.min(0, Math.max(FH - FH * z, FH / 2 - y * z));
  return `translate(${tx}px, ${ty}px) scale(${z})`;
};

// ---------- frame content for one beat ----------
const SceneView: React.FC<{scene: Scene; t: number; local: number; cam?: string}> = ({scene, t, local, cam}) => {
  if (scene.type === 'image') {
    return <Img src={staticFile(scene.src)} style={{width: FW, height: FH, objectFit: 'cover', transformOrigin: '0 0', transform: cam}} />;
  }
  if (scene.type === 'glass') return <GlassScene t={t} coinAt={scene.coinAt} />;
  if (scene.type === 'pen') return <PenScene t={t} text={scene.text} />;
  if (scene.type === 'grave') return <GraveScene t={t} name={scene.name} years={scene.years} piecesAt={scene.piecesAt} />;
  if (scene.type === 'leaves') return <LeavesScene t={t} word={scene.word} strikeAt={scene.strikeAt} />;
  return <CounterScene t={t} value={scene.value} suffix={scene.suffix} />;
};

// Cold open: the payoff line over the soda glass, with a TRUE STORY stamp.
const HookCard: React.FC<{text: string; t: number}> = ({text, t}) => {
  const {fps} = useVideoConfig();
  const local = Math.round(t * fps);
  return (
    <>
      <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, overflow: 'hidden', background: '#FFFDF7', outline: `6px solid ${INK}`}}>
        <GlassScene t={t + 2} />
      </div>
      {t >= 0.5 ? <StampOverlay stamp={{at: 0.5, text: 'TRUE STORY', kind: 'record'}} local={Math.round((t - 0.5) * fps)} /> : null}
      <div style={{position: 'absolute', left: 50, right: 50, top: FY + FH + 40, textAlign: 'center', fontFamily: HEAD, fontSize: 112, lineHeight: 1.02, textTransform: 'uppercase'}}>
        {text.split(' ').map((w, i) => {
          const k = ease(local, i * 3, i * 3 + 7);
          return (
            <span key={i} style={{display: 'inline-block', marginRight: 22, transform: `scale(${0.6 + 0.4 * k})`, opacity: k}}>
              <Riso top={INK} under={i % 2 ? BLUE : PINK} off={5}>{w}</Riso>
            </span>
          );
        })}
      </div>
    </>
  );
};

const SFX_FILE = (name: string) => staticFile(`sfx/${name}.wav`);

// Every sound cue in main-narration seconds: automatic ones from the story structure + episode-specific ones.
const allSfx = (p: StoryProps): Sfx[] => {
  const out: Sfx[] = [];
  p.beats.forEach((b, i) => {
    if (i > 0) out.push({at: b.at, name: 'whoosh', volume: 0.5});
    if (b.date) out.push({at: b.at + 0.05, name: 'stamp', volume: 0.8});
    (b.notes ?? []).forEach((n) => out.push({at: n.at, name: 'tape', volume: 0.6}));
    if (b.stamp) out.push({at: b.stamp.at, name: b.stamp.kind === 'ban' ? 'slam' : 'stamp', volume: 0.9});
  });
  if (p.next) out.push({at: p.end + 0.2, name: 'whoosh', volume: 0.6});
  return [...out, ...(p.sfx ?? [])];
};

export const FoodStory: React.FC<StoryProps> = (p) => {
  const f = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const H = p.hook?.dur ?? 0;
  const T = f / fps; // video time
  const t = T - H; // main-narration time
  const inHook = !!p.hook && t < 0;
  let bi = 0;
  p.beats.forEach((b, i) => { if (t >= b.at) bi = i; });
  const beat = p.beats[bi];
  const bt = Math.max(0, t - beat.at); // seconds into this beat
  const local = Math.round(bt * fps);
  const reveal = ease(local, 0, 9); // "print-in" wipe from the top
  const jitter = local < 9 ? Math.sin(local * 2.3) * 3 : 0;
  const endCard = p.next ? ease(t, p.end + 0.2, p.end + 0.7) : 0;
  const sc = beat.scene;
  const rel = (x?: number) => (x === undefined ? undefined : x - beat.at);
  const sceneAdj: Scene =
    sc.type === 'glass' ? {...sc, coinAt: rel(sc.coinAt)} :
    sc.type === 'grave' ? {...sc, piecesAt: rel(sc.piecesAt)} :
    sc.type === 'leaves' ? {...sc, strikeAt: rel(sc.strikeAt)} : sc;
  const cam = sc.type === 'image' ? camera(beat.shots ?? [{at: beat.at, x: FW / 2, y: FH / 2, z: 1.06}], t, fps) : undefined;
  // zoom punch on keywords: quick bump that decays
  const punch = (p.punches ?? []).reduce((m, at) => (t >= at && t < at + 0.5 ? Math.max(m, 0.07 * Math.exp(-(t - at) * 9)) : m), 0);

  const words = React.useMemo(() => (p.words ?? []).map((w) => ({...w, start: w.start + H, end: w.end + H})), [p.words, H]);
  const sfx = React.useMemo(() => allSfx(p), [p]);
  // music ducks under the narrator, fades in and out
  const speaking = (fr: number) => {
    const s = fr / fps;
    if (p.hook && s < H) return true;
    return words.some((w) => s >= w.start - 0.1 && s <= w.end + 0.15);
  };
  const musicVol = (fr: number) => {
    const base = p.music?.volume ?? 0.2;
    const fade = Math.min(ease(fr, 0, 15), 1 - ease(fr, durationInFrames - 45, durationInFrames - 1));
    return (speaking(fr) ? base * 0.4 : base) * fade;
  };

  return (
    <AbsoluteFill style={{background: PAPER}}>
      {/* masthead */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 70, display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: INK, letterSpacing: 2}}>
        <span>{p.series} · Nº {String(p.number).padStart(3, '0')}</span>
        <span style={{color: PINK}}>{p.title.toUpperCase()}</span>
      </div>
      <div style={{position: 'absolute', left: 60, right: 60, top: 125, height: 6, background: INK, opacity: 0.85}} />

      {inHook && p.hook ? <HookCard text={p.hook.text} t={T} /> : (
        <>
          {/* frame */}
          <div style={{position: 'absolute', left: FX, top: FY, width: FW, height: FH, overflow: 'hidden', background: '#FFFDF7',
            outline: `6px solid ${INK}`, transform: `translateX(${jitter}px) scale(${1 + punch})`, clipPath: `inset(0 0 ${(1 - reveal) * 100}% 0)`}}>
            <SceneView scene={sceneAdj} t={bt} local={local} cam={cam} />
          </div>

          {beat.date ? <DateStamp key={`d${bi}`} text={beat.date} local={local} /> : null}
          {(beat.notes ?? []).map((n, i) => (t >= n.at ? <Sticky key={`${bi}n${i}`} text={n.text} slot={n.slot ?? i} local={Math.round((t - n.at) * fps)} /> : null))}
          {beat.stamp && t >= beat.stamp.at ? <StampOverlay stamp={beat.stamp} local={Math.round((t - beat.stamp.at) * fps)} /> : null}
          <Headline key={`h${bi}`} text={beat.headline} local={local} />
          {words.length ? <ReceiptCaptions words={words} top={1290} size={56} width={900} /> : null}
        </>
      )}

      {/* end card: next story teaser */}
      {p.next ? (
        <AbsoluteFill style={{background: PAPER, opacity: endCard, justifyContent: 'center', alignItems: 'center', padding: 80, textAlign: 'center'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 44, color: PINK, letterSpacing: 4}}>NEXT STORY</div>
          <div style={{fontFamily: HEAD, fontSize: 120, lineHeight: 1.05, marginTop: 30, textTransform: 'uppercase'}}>
            {p.next.split(' ').map((w, i) => <Riso key={i} style={{marginRight: 24}}>{w}</Riso>)}
          </div>
          {p.sources ? <div style={{position: 'absolute', bottom: 120, left: 80, right: 80, fontFamily: MONO, fontSize: 24, color: INK, opacity: 0.7}}>SOURCES: {p.sources.join(' · ')}</div> : null}
        </AbsoluteFill>
      ) : null}

      <Paper />

      {/* audio: hook, narration, music bed, sound effects */}
      {p.hook ? <Audio src={staticFile(p.hook.audio)} /> : null}
      {p.audio ? <Sequence from={Math.round(H * fps)}><Audio src={staticFile(p.audio)} /></Sequence> : null}
      {p.music ? <Audio src={staticFile(p.music.src)} volume={musicVol} /> : null}
      {p.hook ? <Sequence from={Math.round(0.5 * fps)} durationInFrames={60}><Audio src={SFX_FILE('stamp')} volume={0.9} /></Sequence> : null}
      {sfx.map((s, i) => (
        <Sequence key={i} from={Math.round((s.at + H) * fps)} durationInFrames={Math.round(3 * fps)}>
          <Audio src={SFX_FILE(s.name)} volume={s.volume ?? 0.7} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
