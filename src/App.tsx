import React, { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  AnimalId,
  KeyboardLayoutId,
  KeyMetric,
  Lesson,
  SessionRecord,
  UserProfileState,
} from './types';
import { LESSONS, WORLD_INFO } from './data/curriculum';
import { ANIMALS, getMaxRecordedWpm, isAnimalUnlocked, isGameFinished } from './data/animals';
import {
  ACHIEVEMENTS,
  checkNewAchievements,
  createDefaultProfile,
  getRankInfo,
  getTodayIso,
  isLessonUnlocked,
  loadProfile,
} from './utils/gamification';
import { HISTORY_LIMIT } from './utils/profileMerge';
import { Account, createFirebaseBackend } from './utils/account';
import { FIREBASE_CONFIG } from './firebase/config';
import { applyDocumentLanguage, useTranslations } from './i18n';
import { I18N } from './i18n/translations';
import { TitleScreen } from './components/TitleScreen';
import { OnboardingPrologue } from './components/OnboardingPrologue';
import { OverworldMap } from './components/OverworldMap';
import { AnimalAvatarSvg } from './components/AnimalSprite';
import { sandboxSession } from './utils/sandbox';
import { LessonIntro } from './components/LessonIntro';
import { TypingArena } from './components/TypingArena';
import { StatsView } from './components/StatsView';
import { SettingsDialog, SettingsSection } from './components/SettingsDialog';
import { AccountAvatar, AccountView } from './components/AccountPanel';
import { useAccountDeletion } from './components/DeleteAccount';
import { HelpCircle, Home, Keyboard, Settings } from 'lucide-react';

type ActiveTab = 'map' | 'practice' | 'smart' | 'stats';

/** One account per page: guest mode until FIREBASE_CONFIG is filled in */
const account = new Account({
  backend: FIREBASE_CONFIG
    ? createFirebaseBackend(FIREBASE_CONFIG, () =>
        document.documentElement.lang === 'en' ? 'Player' : 'Jugador'
      )
    : null,
});
type AppScreen = 'title' | 'prologue' | 'hub';

function navigateWithViewTransition(updateDom: () => void, focusElementId?: string) {
  const focusAfter = () => {
    if (!focusElementId) return;
    requestAnimationFrame(() => {
      document.getElementById(focusElementId)?.focus({ preventScroll: true });
    });
  };

  const docWithVT = document as Document & {
    startViewTransition?: (cb: () => void) => { finished: Promise<void> };
  };

  if (typeof document === 'undefined' || !docWithVT.startViewTransition) {
    updateDom();
    focusAfter();
    return;
  }

  const transition = docWithVT.startViewTransition(() => {
    flushSync(() => {
      updateDom();
    });
  });

  transition.finished.finally(() => {
    focusAfter();
  });
}

export const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfileState>(() => loadProfile());
  const [screen, setScreen] = useState<AppScreen>('title');
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [playingLesson, setPlayingLesson] = useState<Lesson | null>(null);
  const [tutorialLesson, setTutorialLesson] = useState<Lesson | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsSection, setSettingsSection] = useState<SettingsSection>('settings');
  const openDialog = useCallback((section: SettingsSection) => {
    setSettingsSection(section);
    setSettingsOpen(true);
  }, []);
  const [unlockAllSandbox, setUnlockAllSandbox] = useState(sandboxSession.on);
  // Free exploration is only a preview: while it is on, finished stages are not saved, and the
  // companion and stage picked are kept here instead of in the profile
  const sandboxRef = useRef(sandboxSession.on);
  sandboxRef.current = unlockAllSandbox;
  const [sandboxPick, setSandboxPick] = useState(sandboxSession.pick);
  // Kept for the trip to the sprite editor and back, which unmounts the game
  useEffect(() => {
    sandboxSession.on = unlockAllSandbox;
    sandboxSession.pick = sandboxPick;
  }, [unlockAllSandbox, sandboxPick]);
  const selectedAnimal = sandboxPick.animal ?? profile.selectedAnimal;
  const currentNodeId = sandboxPick.nodeId ?? profile.currentNodeId;
  const [toastBanner, setToastBanner] = useState<{
    animal: AnimalId;
    label: string;
    title: string;
  } | null>(null);

  const lang = profile.settings.uiLanguage;
  const t = useTranslations(lang);
  const rankInfo = getRankInfo(profile.xp);

  useEffect(() => {
    document.documentElement.dataset.theme = profile.settings.theme;
  }, [profile.settings.theme]);

  useEffect(() => {
    applyDocumentLanguage(lang);
  }, [lang]);

  useEffect(() => {
    account.persist(profile);
  }, [profile]);

  // ── Account ────────────────────────────────────────────
  const [accountView, setAccountView] = useState<Omit<AccountView, 'deletion'>>({
    user: account.user,
    cloudAvailable: account.cloudAvailable,
    busy: false,
  });
  const signingIn = useRef(false);
  const signingOut = useRef(false);
  const langRef = useRef(lang);
  langRef.current = lang;
  const selectedAnimalRef = useRef(selectedAnimal);
  selectedAnimalRef.current = selectedAnimal;

  const showNotice = useCallback((title: string) => {
    setToastBanner({
      animal: selectedAnimalRef.current,
      label: I18N[langRef.current].account_title.toUpperCase(),
      title,
    });
    setTimeout(() => setToastBanner(null), 4500);
  }, []);

  useEffect(() => {
    const off = account.onChange((ev, acc) => {
      const tr = I18N[langRef.current];
      setAccountView({ user: acc.user, cloudAvailable: acc.cloudAvailable, busy: false });
      if (ev.type === 'error') {
        signingIn.current = false;
        showNotice(tr.account_sync_error);
        return;
      }
      setProfile(ev.profile);
      if (ev.user && signingIn.current) {
        signingIn.current = false;
        showNotice(tr.account_welcome.replace('{name}', ev.user.name.split(' ')[0]));
      }
      if (!ev.user && ev.deleted) {
        signingOut.current = false;
        showNotice(tr.account_gone);
      }
      if (!ev.user && signingOut.current) {
        signingOut.current = false;
        showNotice(tr.account_signed_out);
      }
    });
    void account.init();
    const flush = () => {
      void account.flush();
    };
    window.addEventListener('pagehide', flush);
    return () => {
      off();
      window.removeEventListener('pagehide', flush);
    };
  }, [showNotice]);

  const handleSignIn = useCallback(async () => {
    signingIn.current = true;
    setAccountView((v) => ({ ...v, busy: true }));
    try {
      await account.signIn();
    } catch (e) {
      signingIn.current = false;
      const code = (e as { code?: string } | null)?.code;
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        showNotice(I18N[langRef.current].account_sign_in_error);
      }
    } finally {
      setAccountView((v) => ({ ...v, busy: false }));
    }
  }, [showNotice]);

  const handleSignOut = useCallback(async () => {
    signingOut.current = true;
    setAccountView((v) => ({ ...v, busy: true, signOutFailed: false }));
    try {
      await account.signOut();
    } catch {
      signingOut.current = false;
      // Shown in the account box: the dialog covers the toasts
      setAccountView((v) => ({ ...v, signOutFailed: true }));
    } finally {
      setAccountView((v) => ({ ...v, busy: false }));
    }
  }, []);

  const runDeletion = useCallback(async () => {
    await account.deleteAccount();
    // This device may also hold a copy of the phone game's progress
    window.localStorage.removeItem('typingzoo_mobile_v1');
    window.localStorage.removeItem('typingzoo_mobile_owner');
  }, []);
  const { deletion, deleteAccount } = useAccountDeletion(runDeletion, Boolean(accountView.user));

  const updateSettings = useCallback((patch: Partial<UserProfileState['settings']>) => {
    setProfile((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  }, []);

  const handleKeyboardLayoutChange = useCallback(
    (nextLayout: KeyboardLayoutId) => {
      updateSettings({ keyboardLayout: nextLayout });
    },
    [updateSettings]
  );

  const handleSelectMapNode = useCallback((lessonId: string) => {
    if (sandboxRef.current) {
      setSandboxPick((prev) => ({ ...prev, nodeId: lessonId }));
      return;
    }
    setProfile((prev) => ({ ...prev, currentNodeId: lessonId }));
  }, []);

  const handleSelectAnimal = useCallback((animalId: AnimalId) => {
    if (sandboxRef.current) {
      setSandboxPick((prev) => ({ ...prev, animal: animalId }));
      return;
    }
    setProfile((prev) => ({ ...prev, selectedAnimal: animalId }));
  }, []);

  /** Leaving free exploration drops its picks, so the player is back with their own companion and stage */
  const handleToggleSandbox = useCallback(() => {
    const turningOff = sandboxRef.current;
    setUnlockAllSandbox(!turningOff);
    setSandboxPick({});
    if (turningOff) {
      const closeIfLocked = (open: Lesson | null) =>
        open && isLessonUnlocked(open, profile.lessonProgress, false) ? open : null;
      setTutorialLesson(closeIfLocked);
      setPlayingLesson(closeIfLocked);
    }
  }, [profile.lessonProgress]);

  const handleStartFromTitle = useCallback(() => {
    if (!profile.completedOnboarding) {
      navigateWithViewTransition(() => {
        setScreen('prologue');
      }, 'prologue-root');
    } else {
      navigateWithViewTransition(() => {
        setTutorialLesson(null);
        setPlayingLesson(null);
        setActiveTab('map');
        setScreen('hub');
      }, 'hub-main-root');
    }
  }, [profile.completedOnboarding]);

  const handleOpenPrologue = useCallback(() => {
    navigateWithViewTransition(() => {
      setTutorialLesson(null);
      setPlayingLesson(null);
      setScreen('prologue');
    }, 'prologue-root');
  }, []);

  const handleFinishPrologue = useCallback(() => {
    setProfile((prev) => ({ ...prev, completedOnboarding: true }));
    navigateWithViewTransition(() => {
      setActiveTab('map');
      setScreen('hub');
    }, 'hub-main-root');
  }, []);

  const handleGoToTitle = useCallback(() => {
    navigateWithViewTransition(() => {
      setTutorialLesson(null);
      setPlayingLesson(null);
      setScreen('title');
    }, 'title-screen-root');
  }, []);

  const launchStageOrTutorial = useCallback(
    (lesson: Lesson) => {
      handleSelectMapNode(lesson.id);
      if (profile.settings.autoShowTutorial) {
        setPlayingLesson(null);
        setTutorialLesson(lesson);
      } else {
        setTutorialLesson(null);
        setPlayingLesson(lesson);
      }
    },
    [handleSelectMapNode, profile.settings.autoShowTutorial]
  );

  const handleFinishTutorialAndStart = useCallback((lesson: Lesson) => {
    setTutorialLesson(null);
    setPlayingLesson(lesson);
  }, []);

  const handleSessionComplete = useCallback(
    (
      record: SessionRecord,
      sessionKeyMetrics: Record<string, KeyMetric>,
      coinsEarned: number
    ) => {
      if (sandboxRef.current) return;
      setProfile((prev) => {
        const today = getTodayIso();
        let nextStreak = prev.streakDays;
        if (prev.lastActiveDate && prev.lastActiveDate !== today) {
          const prevDate = new Date(prev.lastActiveDate + 'T00:00:00');
          const currDate = new Date(today + 'T00:00:00');
          const diffDays = Math.round((currDate.getTime() - prevDate.getTime()) / 86400000);
          nextStreak = diffDays === 1 ? prev.streakDays + 1 : diffDays > 1 ? 1 : prev.streakDays;
        }

        const mergedKeys: Record<string, KeyMetric> = { ...prev.keyMetrics };
        for (const [k, m] of Object.entries(sessionKeyMetrics)) {
          const existing = mergedKeys[k] ?? { presses: 0, errors: 0, totalLatencyMs: 0 };
          mergedKeys[k] = {
            presses: existing.presses + m.presses,
            errors: existing.errors + m.errors,
            totalLatencyMs: existing.totalLatencyMs + m.totalLatencyMs,
          };
        }

        const previouslyUnlockedAnimals = new Set(
          ANIMALS.filter((a) =>
            isAnimalUnlocked(a.id, prev.lessonProgress, false, prev.history, Boolean(prev.usedSpriteEditor))
          ).map((a) => a.id)
        );

        const nextLessonProgress = { ...prev.lessonProgress };
        let nextCurrentNodeId = prev.currentNodeId;
        let nextSelectedAnimal = prev.selectedAnimal;

        if (record.mode === 'lesson' && record.lessonId) {
          const oldProg = nextLessonProgress[record.lessonId];
          const clearedNow = Boolean(oldProg?.cleared || record.passed);
          nextLessonProgress[record.lessonId] = {
            lessonId: record.lessonId,
            cleared: clearedNow,
            stars: Math.max(oldProg?.stars ?? 0, record.passed ? record.stars : 0),
            bestWpm: Math.max(oldProg?.bestWpm ?? 0, record.passed ? record.wpm : 0),
            bestAccuracy: Math.max(oldProg?.bestAccuracy ?? 0, record.passed ? record.accuracy : 0),
            bestTimeSec:
              oldProg?.bestTimeSec && oldProg.bestTimeSec > 0
                ? record.passed
                  ? Math.min(oldProg.bestTimeSec, record.durationSec)
                  : oldProg.bestTimeSec
                : record.passed
                ? record.durationSec
                : 0,
            completions: (oldProg?.completions ?? 0) + (record.passed ? 1 : 0),
            lastPlayedAt: record.timestamp,
          };

          if (record.passed && !oldProg?.cleared) {
            const currLesson = LESSONS.find((l) => l.id === record.lessonId);
            const unlockedNext = currLesson
              ? LESSONS.find((l) => l.order === currLesson.order + 1)
              : undefined;
            if (unlockedNext) {
              nextCurrentNodeId = unlockedNext.id;
            }
          }
        }

        const nextHistory = [record, ...prev.history].slice(0, HISTORY_LIMIT);

        const newlyUnlockedAnimal = ANIMALS.find(
          (a) =>
            !previouslyUnlockedAnimals.has(a.id) &&
            isAnimalUnlocked(a.id, nextLessonProgress, false, nextHistory, Boolean(prev.usedSpriteEditor))
        );
        if (newlyUnlockedAnimal) {
          nextSelectedAnimal = newlyUnlockedAnimal.id;
        }

        const draftState: UserProfileState = {
          ...prev,
          selectedAnimal: nextSelectedAnimal,
          currentNodeId: nextCurrentNodeId,
          xp: prev.xp + record.xpEarned,
          coins: prev.coins + coinsEarned,
          streakDays: nextStreak,
          lastActiveDate: today,
          todayDate: today,
          todayTypedSeconds: prev.todayTypedSeconds + record.durationSec,
          lessonProgress: nextLessonProgress,
          keyMetrics: mergedKeys,
          history: nextHistory,
        };

        const stageObj = record.lessonId
          ? LESSONS.find((l) => l.id === record.lessonId)
          : undefined;
        const newAch = checkNewAchievements(draftState, record, stageObj);
        if (newAch.length > 0) {
          draftState.unlockedAchievements = [...draftState.unlockedAchievements, ...newAch];
        }

        const uiLang = prev.settings.uiLanguage;
        if (newlyUnlockedAnimal) {
          setToastBanner({
            animal: newlyUnlockedAnimal.id,
            label:
              uiLang === 'es'
                ? '¡PERSONAJE PIXEL DESBLOQUEADO!'
                : 'NEW PIXEL COMPANION UNLOCKED!',
            title: `${newlyUnlockedAnimal.name[uiLang]} (${newlyUnlockedAnimal.habitatName[uiLang]})`,
          });
          setTimeout(() => setToastBanner(null), 5000);
        } else if (newAch.length > 0) {
          const ach = ACHIEVEMENTS.find((a) => a.id === newAch[0]);
          if (ach) {
            setToastBanner({
              animal: ach.animal,
              label: uiLang === 'es' ? '¡LOGRO DESBLOQUEADO!' : 'ACHIEVEMENT UNLOCKED!',
              title: ach.title[uiLang],
            });
            setTimeout(() => setToastBanner(null), 4500);
          }
        }

        return draftState;
      });
    },
    []
  );

  // The secret Arctic only counts once the game is finished
  const countedLessons = LESSONS.filter(
    (l) => !WORLD_INFO[l.world].secret || isGameFinished(profile.lessonProgress) || unlockAllSandbox
  );
  const clearedCount = countedLessons.filter((l) => profile.lessonProgress[l.id]?.cleared).length;
  const bestWpm = getMaxRecordedWpm(profile.lessonProgress, profile.history);

  return (
    <div className="app-shell">
      {screen === 'title' ? (
        <TitleScreen
          lang={lang}
          keyboardLayout={profile.settings.keyboardLayout}
          selectedAnimal={selectedAnimal}
          soundProfile={profile.settings.soundProfile}
          hasStartedBefore={profile.completedOnboarding || clearedCount > 0}
          clearedCount={clearedCount}
          totalStages={countedLessons.length}
          bestWpm={bestWpm}
          theme={profile.settings.theme}
          onStartGame={handleStartFromTitle}
          onOpenOnboarding={handleOpenPrologue}
          onQuickPractice={() =>
            navigateWithViewTransition(() => {
              setActiveTab('practice');
              setScreen('hub');
            }, 'hub-main-root')
          }
          accountUser={accountView.user}
          onChangeKeyboardLayout={handleKeyboardLayoutChange}
          onOpenProfile={() => openDialog('profile')}
          onOpenSettings={() => openDialog('settings')}
        />
      ) : (
        <>
          {/* ==================== TOP NAVBAR ==================== */}
          <header className="top-navbar">
            <div className="navbar-inner">
              <div className="brand-cluster">
                <button
                  type="button"
                  className="util-icon-btn home-pill-btn"
                  onClick={handleGoToTitle}
                  aria-label={lang === 'es' ? 'Pantalla de inicio' : 'Title screen'}
                  title={lang === 'es' ? 'Pantalla de inicio' : 'Title screen'}
                >
                  <Home size={17} />
                </button>

                <button
                  type="button"
                  className="brand-logo-btn"
                  onClick={() => {
                    setTutorialLesson(null);
                    setPlayingLesson(null);
                    setActiveTab('map');
                    setScreen('hub');
                  }}
                >
                  <span className="brand-icon-box">
                    <Keyboard size={18} />
                  </span>
                  <span className="brand-text">{t.brand_name}</span>
                </button>
              </div>

              <nav className="nav-links" aria-label="Main navigation">
                <button
                  type="button"
                  className={`nav-link-item ${
                    screen === 'hub' && activeTab === 'map' && !playingLesson && !tutorialLesson
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => {
                    setTutorialLesson(null);
                    setPlayingLesson(null);
                    setActiveTab('map');
                    setScreen('hub');
                  }}
                >
                  {t.nav_map}
                </button>

                <button
                  type="button"
                  className={`nav-link-item ${
                    screen === 'hub' &&
                    activeTab === 'practice' &&
                    !playingLesson &&
                    !tutorialLesson
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => {
                    setTutorialLesson(null);
                    setPlayingLesson(null);
                    setActiveTab('practice');
                    setScreen('hub');
                  }}
                >
                  {t.nav_practice}
                </button>

                <button
                  type="button"
                  className={`nav-link-item ${
                    screen === 'hub' && activeTab === 'smart' && !playingLesson && !tutorialLesson
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => {
                    setTutorialLesson(null);
                    setPlayingLesson(null);
                    setActiveTab('smart');
                    setScreen('hub');
                  }}
                >
                  {t.nav_smart}
                </button>

                <button
                  type="button"
                  className={`nav-link-item ${
                    screen === 'hub' && activeTab === 'stats' && !playingLesson && !tutorialLesson
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => {
                    setTutorialLesson(null);
                    setPlayingLesson(null);
                    setActiveTab('stats');
                    setScreen('hub');
                  }}
                >
                  {t.nav_stats}
                </button>
              </nav>

              <div className="nav-utilities">
                <button
                  type="button"
                  className={`util-icon-btn ${screen === 'prologue' ? 'active-help' : ''}`}
                  onClick={handleOpenPrologue}
                  aria-label={
                    lang === 'es' ? 'Guía animada de dedos y reglas' : 'Animated finger & rules guide'
                  }
                  title={
                    lang === 'es' ? 'Guía animada de dedos y reglas' : 'Animated finger & rules guide'
                  }
                >
                  <HelpCircle size={17} />
                </button>

                <button
                  type="button"
                  className={`util-icon-btn account-nav-btn ${accountView.user ? 'signed-in' : ''}`}
                  onClick={() => openDialog('profile')}
                  aria-label={accountView.user ? `${t.account_open_aria} · ${accountView.user.name}` : t.account_open_aria}
                  title={accountView.user ? `${t.account_open_aria} · ${accountView.user.name}` : t.account_open_aria}
                >
                  <AccountAvatar user={accountView.user} />
                </button>

                <button
                  type="button"
                  className="util-icon-btn"
                  onClick={() => openDialog('settings')}
                  aria-label={t.aria_open_settings}
                  title={t.aria_open_settings}
                >
                  <Settings size={17} />
                </button>
              </div>
            </div>
          </header>

          {/* ==================== MAIN CONTENT AREA ==================== */}
          <main className="main-container" id="hub-main-root" tabIndex={-1}>
            {screen === 'prologue' ? (
              <OnboardingPrologue
                lang={lang}
                keyboardLayout={profile.settings.keyboardLayout}
                soundProfile={profile.settings.soundProfile}
                onChangeKeyboardLayout={handleKeyboardLayoutChange}
                onFinishOnboarding={handleFinishPrologue}
                onBackToTitle={handleGoToTitle}
              />
            ) : tutorialLesson ? (
              <LessonIntro
                lesson={tutorialLesson}
                lang={lang}
                settings={profile.settings}
                onStartLesson={() => handleFinishTutorialAndStart(tutorialLesson)}
                onBackToMap={() => {
                  setTutorialLesson(null);
                  setPlayingLesson(null);
                  setActiveTab('map');
                }}
              />
            ) : playingLesson ? (
              <TypingArena
                animal={selectedAnimal}
                mode="lesson"
                lesson={playingLesson}
                rankInfo={rankInfo}
                settings={profile.settings}
                keyMetrics={profile.keyMetrics}
                onToggleSetting={(k) => updateSettings({ [k]: !profile.settings[k] })}
                onSessionComplete={handleSessionComplete}
                onBackToMap={() => {
                  setPlayingLesson(null);
                  setActiveTab('map');
                }}
                onOpenTutorial={() => {
                  const current = playingLesson;
                  setPlayingLesson(null);
                  setTutorialLesson(current);
                }}
                onNextLesson={(next) => launchStageOrTutorial(next)}
              />
            ) : activeTab === 'map' ? (
              <OverworldMap
                lang={lang}
                keyboardLayout={profile.settings.keyboardLayout}
                selectedLessonId={currentNodeId}
                selectedAnimal={selectedAnimal}
                lessonProgress={profile.lessonProgress}
                history={profile.history}
                unlockAll={unlockAllSandbox}
                usedSpriteEditor={Boolean(profile.usedSpriteEditor)}
                onSelectNode={handleSelectMapNode}
                onSelectAnimal={handleSelectAnimal}
                onPlayLesson={(l) => launchStageOrTutorial(l)}
              />
            ) : activeTab === 'practice' ? (
              <TypingArena
                animal={selectedAnimal}
                mode="free-practice"
                rankInfo={rankInfo}
                settings={profile.settings}
                keyMetrics={profile.keyMetrics}
                onToggleSetting={(k) => updateSettings({ [k]: !profile.settings[k] })}
                onSessionComplete={handleSessionComplete}
                onBackToMap={() => setActiveTab('map')}
              />
            ) : activeTab === 'smart' ? (
              <TypingArena
                animal={selectedAnimal}
                mode="smart-drill"
                rankInfo={rankInfo}
                settings={profile.settings}
                keyMetrics={profile.keyMetrics}
                onToggleSetting={(k) => updateSettings({ [k]: !profile.settings[k] })}
                onSessionComplete={handleSessionComplete}
                onBackToMap={() => setActiveTab('map')}
              />
            ) : (
              <StatsView
                profile={profile}
                onStartSmartDrill={() => {
                  setTutorialLesson(null);
                  setPlayingLesson(null);
                  setActiveTab('smart');
                }}
              />
            )}
          </main>
        </>
      )}

      {toastBanner && (
        <div className="achievement-toast" role="status" aria-live="polite">
          <span className="toast-icon">
            <AnimalAvatarSvg animal={toastBanner.animal} size={38} />
          </span>
          <div>
            <div className="toast-label">{toastBanner.label}</div>
            <div className="toast-title">{toastBanner.title}</div>
          </div>
        </div>
      )}

      <SettingsDialog
        open={settingsOpen}
        section={settingsSection}
        profile={profile}
        unlockAll={unlockAllSandbox}
        onClose={() => setSettingsOpen(false)}
        selectedAnimal={selectedAnimal}
        onSelectAnimal={handleSelectAnimal}
        onUpdateSettings={updateSettings}
        onToggleUnlockAll={handleToggleSandbox}
        account={{ ...accountView, deletion, busy: accountView.busy || deletion === 'busy' }}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onDeleteAccount={deleteAccount}
        onResetProgress={() => {
          const fresh = createDefaultProfile();
          setProfile(fresh);
          setSandboxPick({});
          setTutorialLesson(null);
          setPlayingLesson(null);
          setActiveTab('map');
          setScreen('title');
        }}
      />
    </div>
  );
};

export default App;
