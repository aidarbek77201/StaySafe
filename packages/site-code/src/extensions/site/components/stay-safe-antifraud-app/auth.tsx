import React, { useEffect, useRef, useState } from 'react';
import styles from './stay-safe-antifraud-app.module.css';
const AUTH_LABEL = 'Демонстрационный вход Stay Safe';
export const Auth = ({ open, onClose, onComplete }: { open: boolean; onClose: () => void; onComplete: () => void }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [email, setEmail] = useState(''); const [step, setStep] = useState(false);
  useEffect(() => { const node = dialog.current; if (!node) return; if (open && !node.open) node.showModal(); if (!open && node.open) node.close(); }, [open]);
  return <dialog ref={dialog} className={styles.modal} onCancel={onClose} onClose={onClose} aria-label={AUTH_LABEL}>
    <div className={styles.modalBody}><button className={styles.secondary} type="button" onClick={onClose}>{'Закрыть'}</button><h2 className={styles.sectionTitle}>{step ? 'Подтверждение email' : 'Добро пожаловать в Stay Safe'}</h2>
      <p className={styles.muted}>{'Демонстрационный вход: аккаунт не создаётся, письма не отправляются. Проверки работают локально.'}</p>
      <form hidden={step} onSubmit={e => { e.preventDefault(); setStep(true); }}>
        <div className={styles.row}><button className={styles.tab} aria-pressed={mode === 'signup'} type="button" onClick={() => setMode('signup')}>{'Регистрация'}</button><button className={styles.tab} aria-pressed={mode === 'login'} type="button" onClick={() => setMode('login')}>{'Войти'}</button></div>
        <label className={styles.label}>{'Email'}<input className={styles.input} type="email" autoComplete="email" required value={email} onChange={e => setEmail(e.target.value)} /></label><button className={styles.primary} type="submit">{mode === 'signup' ? 'Start for FREE' : 'Продолжить'}</button>
      </form>
      <div hidden={!step}><p className={styles.text}>{`Имитация защищённого подтверждения для ${email}. Нажмите ниже, чтобы завершить демо.`}</p><button className={styles.primary} type="button" onClick={() => { setStep(false); onComplete(); }}>{'Подтвердить в деморежиме'}</button><button className={styles.secondary} type="button" onClick={() => setStep(false)}>{'Изменить email'}</button></div>
    </div>
  </dialog>;
};
