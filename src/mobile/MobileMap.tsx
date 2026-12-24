import React, { useEffect, useRef } from 'react';
import { Language } from '../types';
import { AnimalAvatarSvg } from '../components/AnimalSprite';
import { OUTLINE, PixelArt, PixelIcon, SCENERY, Scenery, SceneryId, ZOO_COLORS } from '../components/PixelArt';
import { ArrowLeft, Lock } from 'lucide-react';
import { currentStageIndex, isStageOpen, MobileProfile } from './progress';
import { MOBILE_STAGES, MOBILE_WORLD } from './stages';
import { MOBILE_I18N } from './strings';

interface MobileMapProps {
  lang: Language;
  stages: MobileProfile['stages'];
  onBack: () => void;
  onPick: (index: number) => void;
}

const WIDTH = 360;
const HORIZON = 112;
const FIRST_Y = 190;
const STEP = 104;
const HEIGHT = FIRST_Y + STEP * (MOBILE_STAGES.length - 1) + 116;
const BOSS_INDEX = MOBILE_STAGES.length - 1;

/** The path goes down the screen from side to side, with the boss in the middle */
const position = (i: number) => ({
  x: i === BOSS_INDEX ? WIDTH / 2 : i % 2 === 0 ? 100 : 260,
  y: FIRST_Y + STEP * i + (i === BOSS_INDEX ? 34 : 0),
});

const DECOR: [SceneryId, number, number][] = [
  ['bush', 300, 200],
  ['flower', 42, 300],
  ['pine', 318, 412],
  ['fence', 60, 512],
  ['flower', 326, 610],
  ['oak', 48, 726],
  ['fence', 306, 838],
  ['flower', 60, 868],
];

export const MobileMap: React.FC<MobileMapProps> = ({ lang, stages, onBack, onPick }) => {
  const t = MOBILE_I18N[lang];
  const current = currentStageIndex(stages);
  const currentRef = useRef<HTMLButtonElement>(null);

  // Opens on the stage to play, or at the top while it is one of the first
  useEffect(() => {
    window.scrollTo(0, 0);
    if (current > 1) currentRef.current?.scrollIntoView({ block: 'center' });
  }, [current]);

  const place = (x: number, y: number) => ({ left: `${(x / WIDTH) * 100}%`, top: `${(y / HEIGHT) * 100}%` });

  return (
    <main className="m-map">
      <header className="m-bar">
        <button type="button" className="m-icon-btn" onClick={onBack} aria-label={t.back}>
          <ArrowLeft size={20} />
        </button>
        <h1>
          <PixelIcon id="sunflower" size={26} />
          {t.world} · {MOBILE_WORLD.name[lang]}
        </h1>
      </header>

      <div className="m-map-scene" style={{ aspectRatio: `${WIDTH} / ${HEIGHT}` }}>
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect width={WIDTH} height={HEIGHT} fill="var(--surface-elevated)" />
          <rect width={WIDTH} height={HEIGHT} fill={MOBILE_WORLD.color} opacity="0.2" />
          <rect width={WIDTH} height={HORIZON} fill="var(--map-sky)" />
          <Scenery id="cloud" x={70} y={48} px={2.6} />
          <Scenery id="cloud" x={205} y={70} px={2} />
          <Scenery id="cloud" x={300} y={40} px={2.4} />
          <Scenery id="oak" x={52} y={HORIZON} px={2.6} />
          <Scenery id="fence" x={150} y={HORIZON} px={2.6} />
          <Scenery id="bush" x={220} y={HORIZON} px={2.6} />
          <Scenery id="pine" x={310} y={HORIZON} px={2.6} />
          <rect y={HORIZON} width={WIDTH} height="4" fill={OUTLINE} />
          {DECOR.map(([id, x, y]) => (
            <Scenery key={`${id}-${y}`} id={id} x={x} y={y} px={2.4} />
          ))}
          {MOBILE_STAGES.slice(1).map((stage, i) => {
            const a = position(i);
            const b = position(i + 1);
            const open = isStageOpen(i + 1, stages);
            return (
              <g key={stage.id}>
                {open && <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={OUTLINE} strokeWidth="13" />}
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={open ? ZOO_COLORS.trail : 'var(--pixel-cloud)'}
                  strokeWidth={open ? 7 : 5}
                  strokeDasharray={open ? undefined : '9 9'}
                />
              </g>
            );
          })}
          <Scenery id="house" x={position(BOSS_INDEX).x} y={position(BOSS_INDEX).y - 24} px={3} />
        </svg>

        <ol className="m-stages">
          {MOBILE_STAGES.map((stage, i) => {
            const { x, y } = position(i);
            const record = stages[stage.id];
            const open = isStageOpen(i, stages);
            const color = !open
              ? ZOO_COLORS.locked
              : record
              ? ZOO_COLORS.cleared
              : ZOO_COLORS[stage.mode === 'boss' ? 'boss' : stage.mode === 'time-trial' ? 'timer' : 'standard'];
            return (
              <li key={stage.id} style={place(x, y)}>
                <button
                  ref={i === current ? currentRef : undefined}
                  type="button"
                  className="m-stage-btn"
                  disabled={!open}
                  onClick={() => onPick(i)}
                  aria-label={`${stage.code}, ${stage.title[lang]}${open ? '' : `, ${t.locked}`}${
                    record ? `, ${record.stars} ${t.stars}` : ''
                  }`}
                  aria-current={i === current ? 'step' : undefined}
                >
                  <svg viewBox="0 0 12 12" width="48" height="48" shapeRendering="crispEdges" aria-hidden="true">
                    <PixelArt grid={SCENERY.tile} px={1} colors={{ F: color }} />
                  </svg>
                  {!open && <Lock size={16} className="m-stage-lock" />}
                  <span className="m-stage-code">{stage.code}</span>
                  {record && <span className="m-stage-stars">{'★'.repeat(record.stars)}</span>}
                  {i === current && (
                    <span className="m-stage-hero">
                      <AnimalAvatarSvg animal="turtle" size={50} />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <p className="m-more">{t.more}</p>
    </main>
  );
};
