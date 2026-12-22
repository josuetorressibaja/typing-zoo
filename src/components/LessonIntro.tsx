import React, { useEffect, useMemo, useRef } from 'react';
import { Language, Lesson, UserSettings } from '../types';
import { getLessonIntro, getLessonNewKeys, getLessonReviewKeys } from '../data/curriculum';
import { describeKey } from '../data/keyboards';
import { useTranslations } from '../i18n';
import { ArrowLeft, Play } from 'lucide-react';

interface LessonIntroProps {
  lesson: Lesson;
  lang: Language;
  settings: UserSettings;
  onStartLesson: () => void;
  onBackToMap: () => void;
}

/** What a stage is about and the keys it trains, shown before playing it */
export const LessonIntro: React.FC<LessonIntroProps> = ({
  lesson,
  lang,
  settings,
  onStartLesson,
  onBackToMap,
}) => {
  const t = useTranslations(lang);
  const { keyboardLayout, courseLanguage, includeAccents } = settings;
  const newKeys = useMemo(
    () => getLessonNewKeys(lesson, keyboardLayout).map((key) => ({ key, ...describeKey(key, keyboardLayout, lang) })),
    [lesson, keyboardLayout, lang]
  );
  const reviewKeys = useMemo(
    () => getLessonReviewKeys(lesson, courseLanguage, includeAccents, keyboardLayout),
    [lesson, courseLanguage, includeAccents, keyboardLayout]
  );
  const timed = lesson.stageMode !== 'standard';

  const startRef = useRef(onStartLesson);
  startRef.current = onStartLesson;

  // Enter starts the stage from anywhere, unless a control or an open dialog wants the key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat || e.isComposing) return;
      if (e.target instanceof Element && e.target.closest('button, a, input, select, textarea')) return;
      if (document.querySelector('dialog[open]')) return;
      e.preventDefault();
      startRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section className="lesson-intro-card" aria-labelledby="lesson-intro-title">
      <header className="lesson-intro-head">
        <button type="button" className="btn-ghost-back" onClick={onBackToMap} aria-label={t.intro_back_map}>
          <ArrowLeft size={16} />
        </button>
        <span className="stage-code-pill">{lesson.code}</span>
        <h1 id="lesson-intro-title" className="lesson-intro-title">
          {lesson.title[lang]}
        </h1>
      </header>

      <p className="lesson-intro-text">{getLessonIntro(lesson, lang, keyboardLayout)}</p>

      {newKeys.length > 0 && (
        <div>
          <h2 className="lesson-intro-label">{t.intro_new_keys}</h2>
          <ul className="lesson-intro-keys">
            {newKeys.map(({ key, finger, color, combo }) => (
              <li key={key} className="lesson-intro-key" style={{ borderLeftColor: color }}>
                <kbd className="key-mini-cap">{key.length === 1 ? key.toUpperCase() : key}</kbd>
                <span>
                  {finger}
                  {combo && <small>{combo}</small>}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {reviewKeys.length > 0 && (
        <div>
          <h2 className="lesson-intro-label">{newKeys.length > 0 ? t.intro_review_keys : t.intro_practice_keys}</h2>
          <div className="lesson-intro-review">
            {reviewKeys.map((key) => (
              <kbd key={key} className="key-mini-cap">
                {key.toUpperCase()}
              </kbd>
            ))}
          </div>
        </div>
      )}

      <footer className="lesson-intro-foot">
        <span className="lesson-intro-goal">
          {t.intro_goal_accuracy.replace('{n}', String(lesson.minAccuracy))}
          {timed && ` · ${t.intro_goal_time.replace('{n}', String(lesson.timeLimitSec))}`}
        </span>
        <button type="button" className="btn-primary-play" onClick={onStartLesson}>
          <Play size={17} fill="currentColor" />
          {t.intro_play}
          <kbd className="enter-kbd">↵</kbd>
        </button>
      </footer>
    </section>
  );
};
