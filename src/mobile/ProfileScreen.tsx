import React from 'react';
import { AnimalId, Language } from '../types';
import { AnimalAvatarSvg } from '../components/AnimalSprite';
import { DeleteAccount, DeletionState } from '../components/DeleteAccount';
import { ArrowLeft, LogIn, LogOut, User } from 'lucide-react';
import { MOBILE_ANIMALS } from './animals';
import { MobileProfile } from './progress';
import { MOBILE_STAGES } from './stages';
import { MOBILE_I18N } from './strings';
import { SyncState } from './sync';

interface ProfileScreenProps {
  lang: Language;
  stages: MobileProfile['stages'];
  animal: AnimalId;
  account: SyncState;
  onBack: () => void;
  onAnimal: (animal: AnimalId) => void;
  onSignIn: () => void;
  onSignOut: () => void;
  deletion: DeletionState;
  onDeleteAccount: () => void;
}

/** The player's account, totals and companions */
export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  lang,
  stages,
  animal,
  account,
  onBack,
  onAnimal,
  onSignIn,
  onSignOut,
  deletion,
  onDeleteAccount,
}) => {
  const t = MOBILE_I18N[lang];
  const { user } = account;
  const records = MOBILE_STAGES.flatMap((s) => (stages[s.id] ? [stages[s.id]] : []));

  return (
    <main className="m-screen m-profile">
      <header className="m-bar">
        <button type="button" className="m-icon-btn" onClick={onBack} aria-label={t.back}>
          <ArrowLeft size={20} />
        </button>
        <h1>{t.profile}</h1>
      </header>

      <section className="m-account">
        <div>
          {user?.photoURL ? <img src={user.photoURL} alt="" referrerPolicy="no-referrer" /> : <User size={28} />}
          <p>
            <strong>{user ? user.name : t.guest}</strong>
            {user ? t.savedInAccount : t.savedHere}
          </p>
        </div>
        <button type="button" className="m-btn" onClick={user ? onSignOut : onSignIn} disabled={!account.ready}>
          {user ? <LogOut size={18} /> : <LogIn size={18} />}
          {user ? t.signOut : t.signIn}
        </button>
        {account.failed && <p role="status">{user ? t.saveFailed : t.accountFailed}</p>}
        {account.deleted && !user && deletion !== 'done' && <p role="status">{t.accountGone}</p>}
        <DeleteAccount
          lang={lang}
          signedIn={Boolean(user)}
          deletion={deletion}
          onDelete={onDeleteAccount}
          buttonClass="m-btn"
          dangerClass="m-btn m-btn-danger"
        />
      </section>

      <dl className="m-goals">
        <div>
          <dt>{t.stagesDone}</dt>
          <dd>{records.length}</dd>
        </div>
        <div>
          <dt>{t.starsTitle}</dt>
          <dd>{records.reduce((sum, r) => sum + r.stars, 0)}</dd>
        </div>
        <div>
          <dt>{t.bestWpm}</dt>
          <dd>{Math.max(0, ...records.map((r) => r.bestWpm))}</dd>
        </div>
      </dl>

      <h2>{t.companions}</h2>
      <ul className="m-animals">
        {MOBILE_ANIMALS.map((a) => {
          const open = a.unlocked(stages);
          return (
            <li key={a.id}>
              <button type="button" disabled={!open} aria-pressed={a.id === animal} onClick={() => onAnimal(a.id)}>
                <AnimalAvatarSvg animal={a.id} size={64} monoOnly={!open} />
                <strong>{open || !a.secret ? a.name[lang] : '???'}</strong>
                {!open && <span>{a.requirement[lang]}</span>}
              </button>
            </li>
          );
        })}
      </ul>
    </main>
  );
};
