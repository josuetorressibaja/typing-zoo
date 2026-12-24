import React, { useEffect, useRef } from 'react';
import { AnimalId, Language, WorldId } from '../types';
import { WORLD_IDS, WORLD_INFO } from '../data/worlds';
import { AnimalAvatarSvg } from '../components/AnimalSprite';
import { OUTLINE, PixelArt, PixelIcon, SCENERY, Scenery, ZOO_COLORS } from '../components/PixelArt';
import { Decor, WORLD_SCENES } from '../components/worldScenes';
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { currentStageIndex, isStageOpen, isWorldOpen, MobileProfile } from './progress';
import { MOBILE_STAGES, worldStages } from './stages';
import { MOBILE_I18N } from './strings';

interface MobileMapProps {
  lang: Language;
  world: WorldId;
  animal: AnimalId;
  stages: MobileProfile['stages'];
  onBack: () => void;
  onWorld: (world: WorldId) => void;
  /** Index in the whole list of stages */
  onPick: (index: number) => void;
}

const WIDTH = 360;
const HORIZON = 112;
const FIRST_Y = 190;
const STEP = 104;
const TOP_SLOTS = [52, 140, 226, 312];
const NIGHT_STARS = [[24, 30], [118, 22], [176, 44], [250, 26], [338, 66], [140, 80], [30, 84]];

/** The path goes down the screen from side to side, with the boss in the middle */
const position = (i: number, count: number) => {
  const boss = i === count - 1;
  return { x: boss ? WIDTH / 2 : i % 2 === 0 ? 100 : 260, y: FIRST_Y + STEP * i + (boss ? 40 : 0) };
};

const decorSprite = (decor: Decor, x: number, y: number, key: string) => {
  if (!decor) return null;
  const { id, px } = typeof decor === 'string' ? { id: decor, px: 2.4 } : { id: decor.id, px: decor.px * 0.9 };
  // Big sprites shrink so that none of them reaches the path or the edge of the screen
  const width = Math.max(...SCENERY[id].rows.map((r) => r.length));
  return <Scenery key={key} id={id} x={x} y={y} px={Math.min(px, 64 / width)} />;
};

export const MobileMap: React.FC<MobileMapProps> = ({ lang, world, animal, stages, onBack, onWorld, onPick }) => {
  const t = MOBILE_I18N[lang];
  const info = WORLD_INFO[world];
  const scene = WORLD_SCENES[info.biome];
  const list = worldStages(world);
  const first = MOBILE_STAGES.indexOf(list[0]);
  const boss = list.length - 1;
  const height = FIRST_Y + STEP * boss + 122;
  const current = currentStageIndex(stages) - first;
  const next = WORLD_IDS.find((w) => w === world + 1);
  const nextOpen = next !== undefined && isWorldOpen(next, stages);
  const currentRef = useRef<HTMLButtonElement>(null);
  const tabRef = useRef<HTMLButtonElement>(null);

  // Opens on the stage to play, or at the top while it is one of the first
  useEffect(() => {
    window.scrollTo(0, 0);
    if (current > 1) currentRef.current?.scrollIntoView({ block: 'center' });
    const tab = tabRef.current;
    if (tab?.parentElement) tab.parentElement.scrollLeft = tab.offsetLeft - tab.parentElement.clientWidth / 2 + 26;
  }, [current, world]);

  const place = (x: number, y: number) => ({ left: `${(x / WIDTH) * 100}%`, top: `${(y / height) * 100}%` });

  return (
    <main className="m-map">
      <header className="m-map-head">
        <div className="m-bar">
          <button type="button" className="m-icon-btn" onClick={onBack} aria-label={t.back}>
            <ArrowLeft size={20} />
          </button>
          <h1>
            {t.world} {world} · {info.name[lang]}
          </h1>
        </div>
        <nav className="m-worlds" aria-label={t.worlds}>
          {WORLD_IDS.filter((w) => !WORLD_INFO[w].secret || isWorldOpen(w, stages)).map((w) => {
            const open = isWorldOpen(w, stages);
            return (
              <button
                key={w}
                ref={w === world ? tabRef : undefined}
                type="button"
                disabled={!open}
                onClick={() => onWorld(w)}
                aria-current={w === world ? 'page' : undefined}
                aria-label={`${t.world} ${w}, ${WORLD_INFO[w].name[lang]}${open ? '' : `, ${t.locked}`}`}
                style={{ borderBottomColor: WORLD_INFO[w].color }}
              >
                <PixelIcon
                  id={WORLD_SCENES[WORLD_INFO[w].biome].icon}
                  size={26}
                  mono={open ? undefined : 'var(--text-muted)'}
                />
              </button>
            );
          })}
        </nav>
      </header>

      <div className="m-map-scene" style={{ aspectRatio: `${WIDTH} / ${height}` }}>
        <svg viewBox={`0 0 ${WIDTH} ${height}`} shapeRendering="crispEdges" aria-hidden="true">
          <rect width={WIDTH} height={height} fill="var(--surface-elevated)" />
          <rect width={WIDTH} height={height} fill={info.color} opacity="0.2" />
          {scene.night && <rect width={WIDTH} height={height} fill="#1b1d3a" opacity="0.3" />}
          <rect width={WIDTH} height={HORIZON} fill={scene.night ? '#2b2e5c' : 'var(--map-sky)'} />
          {scene.night && NIGHT_STARS.map(([x, y]) => <rect key={x} x={x} y={y} width="3" height="3" fill="#f4e9b8" />)}
          {scene.night ? (
            <Scenery id="moon" x={296} y={58} px={2.6} />
          ) : (
            <Scenery id="cloud" x={300} y={40} px={2.4} />
          )}
          <Scenery id="cloud" x={70} y={48} px={2.6} opacity={scene.night ? 0.55 : 1} />
          <Scenery id="cloud" x={205} y={scene.night ? 66 : 58} px={2} opacity={scene.night ? 0.55 : 1} />
          {TOP_SLOTS.map((x, i) => decorSprite(scene.top[i], x, HORIZON, `top-${i}`))}
          <rect y={HORIZON} width={WIDTH} height="4" fill={OUTLINE} />
          {scene.water && <rect y={height - 74} width={WIDTH} height="74" fill={scene.water} opacity="0.4" />}
          {/* Beside every stage, on the side the path leaves free */}
          {list.slice(0, boss).map((stage, i) =>
            decorSprite(scene.bottom[i], i % 2 === 0 ? 318 : 42, FIRST_Y + STEP * i + 26, stage.id)
          )}
          {decorSprite(scene.bottom[(boss + 1) % scene.bottom.length], 314, height - 16, 'end')}
          {decorSprite(scene.bottom[boss % scene.bottom.length], 48, height - 16, 'start')}

          {list.slice(1).map((stage, i) => {
            const a = position(i, list.length);
            const b = position(i + 1, list.length);
            const open = isStageOpen(first + i + 1, stages);
            const line = { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
            return (
              <g key={stage.id}>
                {open && <line {...line} stroke={OUTLINE} strokeWidth="13" />}
                <line
                  {...line}
                  stroke={open ? ZOO_COLORS.trail : 'var(--pixel-cloud)'}
                  strokeWidth={open ? 7 : 5}
                  strokeDasharray={open ? undefined : '9 9'}
                />
              </g>
            );
          })}
          <Scenery id={scene.landmark} x={WIDTH / 2} y={position(boss, list.length).y - 22} px={2.5} />
        </svg>

        <ol className="m-stages">
          {list.map((stage, i) => {
            const { x, y } = position(i, list.length);
            const record = stages[stage.id];
            const open = isStageOpen(first + i, stages);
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
                  onClick={() => onPick(first + i)}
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
                      <AnimalAvatarSvg animal={animal} size={50} />
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {next && nextOpen ? (
        <button type="button" className="m-btn-primary m-next-world" onClick={() => onWorld(next)}>
          {t.nextWorld}
          <ArrowRight size={20} />
        </button>
      ) : (
        <p className="m-more">{next ? (WORLD_INFO[next].secret ? t.beatFinalBoss : t.beatBoss) : t.theEnd}</p>
      )}
    </main>
  );
};
