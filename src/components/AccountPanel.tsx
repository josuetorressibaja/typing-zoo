import React from 'react';
import { LogIn, LogOut, User } from 'lucide-react';
import { Language } from '../types';
import { useTranslations } from '../i18n';
import { AccountUser } from '../utils/account';
import { DeleteAccount, DeletionState } from './DeleteAccount';

export interface AccountView {
  user: AccountUser | null;
  cloudAvailable: boolean;
  busy: boolean;
  /** The last progress could not be saved, so the session stays open */
  signOutFailed?: boolean;
  deletion: DeletionState;
}

export const AccountAvatar: React.FC<{ user: AccountUser | null; size?: number }> = ({
  user,
  size = 17,
}) =>
  user?.photoURL ? (
    <img className="account-avatar-img" src={user.photoURL} alt="" referrerPolicy="no-referrer" />
  ) : (
    <User size={size} />
  );

interface AccountPanelProps {
  lang: Language;
  account: AccountView;
  onSignIn: () => void;
  onSignOut: () => void;
  onDeleteAccount: () => void;
}

/** The account box at the top of the settings dialog */
export const AccountPanel: React.FC<AccountPanelProps> = ({ lang, account, onSignIn, onSignOut, onDeleteAccount }) => {
  const t = useTranslations(lang);
  const { user, cloudAvailable, busy } = account;
  const note = !cloudAvailable ? t.account_not_enabled : user ? '' : t.account_sign_in_note;

  return (
    <div className="setting-group account-panel">
      <span className="setting-label">{t.account_title}</span>
      <div className="account-row">
        <span className="account-avatar">
          <AccountAvatar user={user} size={22} />
        </span>
        <div className="account-who">
          <strong>{user ? user.name : t.account_guest}</strong>
          <span className="stat-sub-note">{user ? t.account_signed_sub : t.account_guest_sub}</span>
        </div>
        {user ? (
          <button type="button" className="btn-dark-secondary" onClick={onSignOut} disabled={busy}>
            <LogOut size={15} />
            {t.account_sign_out}
          </button>
        ) : (
          <button
            type="button"
            className="btn-blue-restart"
            onClick={onSignIn}
            disabled={busy || !cloudAvailable}
          >
            <LogIn size={15} />
            {t.account_sign_in}
          </button>
        )}
      </div>
      {user && account.signOutFailed && (
        <p className="stat-sub-note sandbox-warning" role="alert">
          {t.account_sign_out_error}
        </p>
      )}
      {note && <p className="stat-sub-note">{note}</p>}
      <DeleteAccount
        lang={lang}
        signedIn={Boolean(user)}
        deletion={account.deletion}
        onDelete={onDeleteAccount}
        buttonClass="btn-dark-secondary"
        dangerClass="btn-danger-solid"
      />
    </div>
  );
};
