import React, { useCallback, useEffect, useRef, useState } from 'react';
import { WorldId } from '../types';
import { AnimalAvatarSvg } from '../components/AnimalSprite';
import { Scenery } from '../components/PixelArt';
import { AUTHOR_LINKEDIN, AUTHOR_NAME } from '../components/SiteCredit';
import { Moon, PawPrint, Play, Sun, User, Volume2, VolumeX } from 'lucide-react';
import { activeAnimal, MobileAnimal, newAnimals } from './animals';
import { MobileMap } from './MobileMap';
import { ProfileScreen } from './ProfileScreen';
import { currentStageIndex, loadMobileProfile, MobileProfile, MobileResult, recordResult, saveMobileProfile } from './progress';
import { MOBILE_STAGES } from './stages';
import { StageScreen } from './StageScreen';
import { isPhone } from '../utils/phone';
import { MOBILE_I18N } from './strings';
import { useKeyboardViewport } from './useKeyboardViewport';
import { useMobileAccount } from './useMobileAccount';

type Screen = { name: 'title' } | { name: 'map' } | { name: 'profile' } | { name: 'stage'; index: number };

export const MobileApp: React.FC = () => {
  const [profile, setProfile] = useState<MobileProfile>(loadMobileProfile);
  const [screen, setScreen] = useState<Screen>({ name: 'title' });
  const fieldRef = useRef<HTMLInputElement>(null);
  const keyboardOpen = useKeyboardViewport();
  const { lang, theme, sound, stages } = profile;
  const animal = activeAnimal(profile);
  const t = MOBILE_I18N[lang];
  const { account, signIn, signOut, deletion, deleteAccount } = useMobileAccount(profile, setProfile);
  /** World shown on the map: the last one opened there or played */
  const [world, setWorld] = useState<WorldId>(1);
  const [unlocked, setUnlocked] = useState<MobileAnimal[]>([]);

  useEffect(() => saveMobileProfile(profile), [profile]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
    document.title = t.pageTitle;
  }, [lang, theme, t]);

  // Every screen is a step in the history, so the phone's back gesture works inside the game
  useEffect(() => {
    window.history.replaceState({ name: 'title' }, '');
    const onPop = (e: PopStateEvent) => setScreen((e.state as Screen | null) ?? { name: 'title' });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const open = (next: Screen) => {
    window.history.pushState(next, '');
    setScreen(next);
  };
  const back = () => window.history.back();

  // The map places itself on the current stage
  useEffect(() => {
    if (screen.name !== 'map') window.scrollTo(0, 0);
  }, [screen]);

  const stage = screen.name === 'stage' ? MOBILE_STAGES[screen.index] : null;
  const stageId = stage?.id;
  const onFinish = useCallback(
    (result: MobileResult) => {
      if (!stageId) return;
      setUnlocked(newAnimals(stages, recordResult(profile, stageId, result).stages));
      setProfile((prev) => recordResult(prev, stageId, result));
    },
    [stageId, stages, profile]
  );
  const enterStage = (index: number) => {
    setUnlocked([]);
    setWorld(MOBILE_STAGES[index].world);
  };

  return (
    <>
      {/* Always present: the keyboard opens only when a tap focuses a field that already exists */}
      <input
        ref={fieldRef}
        className="m-field"
        type="text"
        autoCapitalize="none"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="done"
        tabIndex={-1}
        aria-label={t.textLabel}
      />

      {screen.name === 'title' && (
        <main className="m-screen m-title">
          <div className="m-settings">
            <button
              type="button"
              className="m-icon-btn"
              onClick={() => setProfile((p) => ({ ...p, lang: lang === 'es' ? 'en' : 'es' }))}
              aria-label={t.language}
            >
              {lang === 'es' ? 'EN' : 'ES'}
            </button>
            <button
              type="button"
              className="m-icon-btn"
              onClick={() => setProfile((p) => ({ ...p, sound: sound === 'off' ? 'mechanical' : 'off' }))}
              aria-label={t.sound}
              aria-pressed={sound !== 'off'}
            >
              {sound === 'off' ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <button
              type="button"
              className="m-icon-btn"
              onClick={() => setProfile((p) => ({ ...p, theme: theme === 'light' ? 'midnight' : 'light' }))}
              aria-label={t.theme}
              aria-pressed={theme === 'midnight'}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button type="button" className="m-icon-btn" onClick={() => open({ name: 'profile' })} aria-label={t.profile}>
              {account.user?.photoURL ? (
                <img src={account.user.photoURL} alt="" referrerPolicy="no-referrer" />
              ) : (
                <User size={20} />
              )}
            </button>
          </div>

          <h1 className="m-logo">
            <span>TYPING</span>
            <span className="m-logo-zoo" aria-hidden="true">
              <i>Z</i>
              <i>O</i>
              <i>O</i>
            </span>
            <span className="sr-only">ZOO</span>
            <small>{t.tag}</small>
          </h1>

          <div className="m-title-scene" aria-hidden="true">
            <svg viewBox="0 0 340 120" shapeRendering="crispEdges">
              <Scenery id={theme === 'midnight' ? 'moon' : 'cloud'} x={280} y={44} px={2.8} />
              <Scenery id="cloud" x={70} y={36} px={2.6} />
              <Scenery id="palm" x={230} y={108} px={3} />
              <Scenery id="flower" x={270} y={108} px={3} />
              <Scenery id="pine" x={308} y={108} px={3} />
              <rect y="107" width="340" height="3" fill="var(--pixel-ink)" />
            </svg>
            <span className="m-title-hero">
              <AnimalAvatarSvg animal={animal} size={76} />
            </span>
          </div>

          <p className="m-tagline">{t.tagline}</p>
          <button
            type="button"
            className="m-btn-primary"
            onClick={() => {
              setWorld(MOBILE_STAGES[currentStageIndex(stages)].world);
              open({ name: 'map' });
            }}
          >
            <Play size={20} fill="currentColor" />
            {Object.keys(stages).length ? t.keepPlaying : t.play}
          </button>
          <button type="button" className="m-btn" onClick={() => open({ name: 'profile' })}>
            <PawPrint size={18} />
            {t.companions}
          </button>
          {/* On a phone, that page would only send the player back here */}
          {!isPhone() && (
            <a className="m-link" href="/">
              {t.desktop}
            </a>
          )}
          <p className="m-credit">
            {t.credit}{' '}
            <a href={AUTHOR_LINKEDIN} target="_blank" rel="noopener">
              {AUTHOR_NAME}
            </a>
          </p>
        </main>
      )}

      {screen.name === 'map' && (
        <MobileMap
          lang={lang}
          world={world}
          animal={animal}
          stages={stages}
          onBack={back}
          onWorld={setWorld}
          onPick={(index) => {
            enterStage(index);
            open({ name: 'stage', index });
          }}
        />
      )}

      {screen.name === 'profile' && (
        <ProfileScreen
          lang={lang}
          stages={stages}
          animal={animal}
          account={account}
          onBack={back}
          onAnimal={(id) => setProfile((p) => ({ ...p, animal: id }))}
          onSignIn={signIn}
          onSignOut={signOut}
          deletion={deletion}
          onDeleteAccount={deleteAccount}
        />
      )}

      {screen.name === 'stage' && stage && (
        <StageScreen
          key={stage.id}
          stage={stage}
          lang={lang}
          sound={sound}
          animal={animal}
          unlocked={unlocked}
          record={stages[stage.id]}
          fieldRef={fieldRef}
          keyboardOpen={keyboardOpen}
          onBack={back}
          onFinish={onFinish}
          onNext={() => {
            // Replaces the finished stage, so going back always leads to the map
            const next = { name: 'stage' as const, index: screen.index + 1 };
            enterStage(next.index);
            window.history.replaceState(next, '');
            setScreen(next);
          }}
        />
      )}
    </>
  );
};
