import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimalId, Language, SoundProfile } from '../types';
import { AnimalAvatarSvg } from '../components/AnimalSprite';
import { PixelIcon } from '../components/PixelArt';
import { soundEngine } from '../utils/sound';
import { ArrowLeft, ArrowRight, Info, Map as MapIcon, Play, RotateCcw } from 'lucide-react';
import { MobileAnimal } from './animals';
import { keySteps, thumbFor } from './keys';
import { KeyTips } from './KeyTips';
import { gradeMobile, MobileRecord, MobileResult } from './progress';
import { MOBILE_STAGES, MobileStage, stageText } from './stages';
import { MOBILE_I18N } from './strings';
import { ThumbKeyboard } from './ThumbKeyboard';
import { applyValue, EMPTY_TYPING, expectedChar, getScore, isFinished, normalizeText, typedWords, TypingState } from './typing';

interface StageScreenProps {
  stage: MobileStage;
  lang: Language;
  sound: SoundProfile;
  animal: AnimalId;
  /** Companions unlocked by the last result */
  unlocked: MobileAnimal[];
  record?: MobileRecord;
  /** The field that keeps the phone keyboard open. It lives above every screen */
  fieldRef: React.RefObject<HTMLInputElement>;
  keyboardOpen: boolean;
  onBack: () => void;
  onFinish: (result: MobileResult) => void;
  onNext: () => void;
}

/** Worlds that teach characters outside the letters page */
const TIP_WORLDS = [4, 5, 6, 10];

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;

export const StageScreen: React.FC<StageScreenProps> = ({
  stage,
  lang,
  sound,
  animal,
  unlocked,
  record,
  fieldRef,
  keyboardOpen,
  onBack,
  onFinish,
  onNext,
}) => {
  const t = MOBILE_I18N[lang];
  const target = useMemo(() => stageText(stage, lang), [stage, lang]);
  const [phase, setPhase] = useState<'intro' | 'play' | 'result'>('intro');
  const [typing, setTyping] = useState<TypingState>(EMPTY_TYPING);
  const [seconds, setSeconds] = useState(0);
  const [focused, setFocused] = useState(false);
  const [assisted, setAssisted] = useState(false);
  const [result, setResult] = useState<MobileResult | null>(null);

  const typingRef = useRef(typing);
  /** Time played, which stops while the keyboard is away or the player is in another app */
  const playedMs = useRef(0);
  const runningSince = useRef<number | null>(null);
  const assistTimer = useRef(0);

  const elapsed = useCallback(
    () => (playedMs.current + (runningSince.current === null ? 0 : performance.now() - runningSince.current)) / 1000,
    []
  );
  const pause = useCallback(() => {
    if (runningSince.current === null) return;
    playedMs.current += performance.now() - runningSince.current;
    runningSince.current = null;
  }, []);

  // Phones only open the keyboard from inside a tap, so this must run in the click handler
  const begin = () => {
    const field = fieldRef.current;
    typingRef.current = EMPTY_TYPING;
    playedMs.current = 0;
    runningSince.current = null;
    setTyping(EMPTY_TYPING);
    setSeconds(0);
    setAssisted(false);
    setResult(null);
    setPhase('play');
    if (field) {
      field.value = '';
      field.focus({ preventScroll: true });
    }
    soundEngine.playKey(sound, true);
  };

  const reopenKeyboard = () => {
    const field = fieldRef.current;
    if (!field) return;
    // Android can hide the keyboard and leave the field focused: focusing it again needs a blur
    if (!keyboardOpen) field.blur();
    field.focus({ preventScroll: true });
  };

  const finish = useCallback(
    (timedOut: boolean) => {
      const time = elapsed();
      pause();
      const graded = gradeMobile(stage, getScore(typingRef.current, target, time), timedOut);
      setSeconds(time);
      setResult(graded);
      setPhase('result');
      fieldRef.current?.blur();
      soundEngine.playComplete(sound, graded.stars);
      onFinish(graded);
    },
    [elapsed, pause, stage, target, fieldRef, sound, onFinish]
  );

  useEffect(() => {
    const field = fieldRef.current;
    if (phase !== 'play' || !field) return;

    const onInput = () => {
      const change = applyValue(typingRef.current, field.value, target);
      typingRef.current = change.state;
      if (normalizeText(field.value) !== change.state.typed) {
        field.value = change.state.typed;
        field.setSelectionRange(field.value.length, field.value.length);
      }
      if (change.assisted) {
        setAssisted(true);
        window.clearTimeout(assistTimer.current);
        assistTimer.current = window.setTimeout(() => setAssisted(false), 3500);
      }
      if (runningSince.current === null && change.state.typed) runningSince.current = performance.now();
      if (change.missed) {
        soundEngine.playError(sound);
        navigator.vibrate?.(25);
      } else {
        soundEngine.playKey(sound, change.state.typed.endsWith(' '));
      }
      setTyping(change.state);
      if (isFinished(change.state.typed, target)) finish(false);
    };
    const onFocus = () => setFocused(true);
    const onBlur = () => {
      pause();
      setFocused(false);
    };
    const onHidden = () => document.hidden && pause();
    const noPaste = (e: Event) => e.preventDefault();

    setFocused(document.activeElement === field);
    field.addEventListener('input', onInput);
    field.addEventListener('focus', onFocus);
    field.addEventListener('blur', onBlur);
    field.addEventListener('paste', noPaste);
    document.addEventListener('visibilitychange', onHidden);
    return () => {
      field.removeEventListener('input', onInput);
      field.removeEventListener('focus', onFocus);
      field.removeEventListener('blur', onBlur);
      field.removeEventListener('paste', noPaste);
      document.removeEventListener('visibilitychange', onHidden);
      window.clearTimeout(assistTimer.current);
    };
  }, [phase, fieldRef, target, sound, finish, pause]);

  useEffect(() => {
    if (phase !== 'play') return;
    const id = window.setInterval(() => {
      const time = elapsed();
      setSeconds(time);
      if (stage.timeLimitSec && time >= stage.timeLimitSec) finish(true);
    }, 200);
    return () => window.clearInterval(id);
  }, [phase, elapsed, stage, finish]);

  // Leaving the stage closes the keyboard
  useEffect(() => {
    const field = fieldRef.current;
    return () => field?.blur();
  }, [fieldRef]);

  if (phase === 'intro') {
    return (
      <main className="m-screen m-intro">
        <header className="m-bar">
          <button type="button" className="m-icon-btn" onClick={onBack} aria-label={t.back}>
            <ArrowLeft size={20} />
          </button>
          <span className="m-code">{stage.code}</span>
          <h1>{stage.title[lang]}</h1>
        </header>
        <p>{stage.intro[lang]}</p>
        {TIP_WORLDS.includes(stage.world) ? (
          <KeyTips lang={lang} text={target} />
        ) : (
          <ThumbKeyboard lang={lang} only={stage.only} />
        )}
        <dl className="m-goals">
          <div>
            <dt>{t.accuracy}</dt>
            <dd>{stage.minAccuracy}%</dd>
          </div>
          <div>
            <dt>{t.time}</dt>
            <dd>{stage.timeLimitSec ? clock(stage.timeLimitSec) : t.noLimit}</dd>
          </div>
          <div>
            <dt>{t.wpm}</dt>
            <dd>{stage.targetWpm}</dd>
          </div>
        </dl>
        <p className="m-note">
          <Info size={18} />
          {t.autocorrect}
        </p>
        <button type="button" className="m-btn-primary" onClick={begin}>
          <Play size={20} fill="currentColor" />
          {t.start}
        </button>
      </main>
    );
  }

  if (phase === 'result' && result) {
    const isBoss = stage.mode === 'boss';
    const hasNext = stage !== MOBILE_STAGES[MOBILE_STAGES.length - 1];
    return (
      <main className="m-screen m-result">
        <AnimalAvatarSvg animal={animal} size={92} />
        <h1>
          {result.passed ? (isBoss ? t.bossCleared : t.cleared) : result.failedReason === 'timeout' ? t.timeout : t.inaccurate}
        </h1>
        {result.passed ? (
          <div className="m-result-stars" role="img" aria-label={`${result.stars} ${t.stars}`}>
            {[1, 2, 3].map((n) => (
              <PixelIcon key={n} id="star" size={44} mono={n <= result.stars ? undefined : 'var(--border-subtle)'} />
            ))}
          </div>
        ) : (
          <p>{result.failedReason === 'timeout' ? t.timeoutHint : t.inaccurateHint(stage.minAccuracy)}</p>
        )}
        <dl className="m-goals">
          <div>
            <dt>{t.wpm}</dt>
            <dd>{result.wpm}</dd>
          </div>
          <div>
            <dt>{t.accuracy}</dt>
            <dd>{result.accuracy}%</dd>
          </div>
          <div>
            <dt>{t.time}</dt>
            <dd>{clock(seconds)}</dd>
          </div>
        </dl>
        {record && (
          <p className="m-best">
            {t.best}: {record.bestWpm} {t.wpm} · {record.bestAccuracy}%
          </p>
        )}
        {unlocked.map((a) => (
          <p key={a.id} className="m-unlocked">
            <AnimalAvatarSvg animal={a.id} size={52} />
            <strong>{t.newCompanion(a.name[lang])}</strong>
          </p>
        ))}
        {result.passed && hasNext && (
          <button type="button" className="m-btn-primary" onClick={onNext}>
            {t.next}
            <ArrowRight size={20} />
          </button>
        )}
        <button type="button" className={result.passed ? 'm-btn' : 'm-btn-primary'} onClick={begin}>
          <RotateCcw size={18} />
          {t.retry}
        </button>
        <button type="button" className="m-btn" onClick={onBack}>
          <MapIcon size={18} />
          {t.map}
        </button>
      </main>
    );
  }

  const next = expectedChar(typing.typed, target);
  const thumb = next ? thumbFor(next) : null;
  const steps = next ? keySteps(next) : null;
  const hint = steps
    ? [steps.symbols && !steps.hold && '123', steps.shift && '⇧', steps.hold && t.hold(steps.hold)].filter(Boolean).join(' + ')
    : '';
  const left = stage.timeLimitSec ? Math.max(0, Math.ceil(stage.timeLimitSec - seconds)) : null;

  return (
    <main className="m-play" onClick={reopenKeyboard}>
      <header className="m-play-bar">
        <button
          type="button"
          className="m-icon-btn"
          onClick={(e) => {
            e.stopPropagation();
            onBack();
          }}
          aria-label={t.back}
        >
          <ArrowLeft size={20} />
        </button>
        <span className="m-code">{stage.code}</span>
        <div className="m-progress" aria-hidden="true">
          <i style={{ width: `${Math.min(100, (typing.typed.length / target.length) * 100)}%` }} />
        </div>
        <span className={`m-clock ${left !== null && left <= 10 ? 'low' : ''}`}>{clock(left ?? seconds)}</span>
      </header>

      <PlayText animal={animal} target={target} typed={typing.typed} label={t.textLabel} />

      <footer className="m-thumb-cue">
        {assisted ? (
          <p role="status">{t.assisted}</p>
        ) : focused ? (
          <>
            <span className={`m-thumb-name left ${thumb === 'left' || next === ' ' ? 'on' : 'resting'}`}>{t.left}</span>
            {hint && <kbd className="m-hint">{hint}</kbd>}
            <span className={`m-thumb-name right ${thumb === 'right' || next === ' ' ? 'on' : 'resting'}`}>{t.right}</span>
          </>
        ) : (
          <button type="button" className="m-btn">
            {t.tapToType}
          </button>
        )}
      </footer>
    </main>
  );
};

/** The text word by word, with the companion hopping over the current one */
const PlayText: React.FC<{ animal: AnimalId; target: string; typed: string; label: string }> = ({
  animal,
  target,
  typed,
  label,
}) => {
  const words = useMemo(() => target.split(' '), [target]);
  const done = typedWords(typed);
  const current = Math.min(done.length, words.length) - 1;
  const boxRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);

  // Keeps the line being typed at the top, under the space the turtle needs
  useEffect(() => {
    const box = boxRef.current;
    const word = wordRef.current;
    if (box && word) box.scrollTo({ top: word.offsetTop - box.offsetTop - 46 });
  }, [current]);

  return (
    <div className="m-text" ref={boxRef}>
      <p className="sr-only">
        {label}: {target}
      </p>
      <div aria-hidden="true" className="m-words">
        {words.map((word, i) => {
          const mine = i < done.length ? done[i] : '';
          return (
            <span
              key={i}
              ref={i === current ? wordRef : undefined}
              className={`m-word ${i === current ? 'current' : i < current ? 'past' : ''}`}
            >
              {i === current && (
                <span className="m-hopper">
                  <AnimalAvatarSvg animal={animal} size={36} />
                </span>
              )}
              {[...word].map((ch, c) => {
                const state =
                  c < mine.length
                    ? mine[c] === ch
                      ? 'ok'
                      : 'bad'
                    : i < current
                    ? 'bad'
                    : i === current && c === mine.length
                    ? `next ${thumbFor(ch) ?? ''}`
                    : '';
                return (
                  <span key={c} className={state}>
                    {ch}
                  </span>
                );
              })}
              {mine.length > word.length && <span className="bad extra">{mine.slice(word.length)}</span>}
              {i === current && mine.length >= word.length && i < words.length - 1 && <span className="next gap">{' '}</span>}
            </span>
          );
        })}
      </div>
    </div>
  );
};
