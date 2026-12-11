import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import styles from './stay-safe-antifraud-app.module.css';
import type { StaySafeAntifraudAppProps } from './stay-safe-antifraud-app.props';
import { Auth } from './auth';
import { Workspace } from './workspace';
import { tools, descriptions } from './tool-data';

const StaySafeAntifraudApp: React.FC<StaySafeAntifraudAppProps> = (props) => {
  const { id, className, direction, title, description, ctaLabel, eyebrow, dashboardTitle, privacyLabel, elementProps, isOpen, onClick, onMouseIn, onMouseOut, onFocus, onBlur } = props;
  const [open, setOpen] = useState(Boolean(isOpen));
  const [authenticated, setAuthenticated] = useState(false);
  const [active, setActive] = useState(0);
  useEffect(() => setOpen(Boolean(isOpen)), [isOpen]);
  return <section id={id} dir={direction} lang="ru" className={clsx('stay-safe-antifraud-app', styles.root, styles.fallbackDirection, className)}>
    <header className={styles.header}><span className={styles.brand}>{title}</span><span className={styles.pill}>{'Личная защита от мошенничества'}</span><button type="button" className={styles.secondary} onClick={() => authenticated ? setAuthenticated(false) : setOpen(true)}>{authenticated ? 'Выйти из демо' : 'Войти'}</button></header>
    <div hidden={authenticated}>
      <div className={styles.hero}>
        <p {...elementProps?.staySafeAntifraudAppEyebrow} className={clsx('stay-safe-antifraud-app-eyebrow', styles.eyebrow, elementProps?.staySafeAntifraudAppEyebrow?.className)}>{eyebrow}</p>
        <h1 {...elementProps?.staySafeAntifraudAppTitle} className={clsx('stay-safe-antifraud-app-title', styles.title, elementProps?.staySafeAntifraudAppTitle?.className)}>{title}</h1>
        <p {...elementProps?.staySafeAntifraudAppDescription} className={clsx('stay-safe-antifraud-app-description', styles.description, elementProps?.staySafeAntifraudAppDescription?.className)}>{description}</p>
        <button {...elementProps?.staySafeAntifraudAppCta} className={clsx('stay-safe-antifraud-app-cta', styles.primary, elementProps?.staySafeAntifraudAppCta?.className)} type="button" onClick={event => { setOpen(true); onClick?.(event); }} onMouseEnter={onMouseIn} onMouseLeave={onMouseOut} onFocus={onFocus} onBlur={onBlur}>{ctaLabel}</button>
        <p className={styles.muted}>{privacyLabel}</p>
        <div className={styles.seal} aria-hidden="true">{'✓'}</div>
      </div>
    </div>
    <div hidden={!authenticated}><h2 className={styles.dashboardTitle}>{dashboardTitle}</h2></div>
    <div className={styles.cards}>{tools.slice(0, 3).map((tool, i) => <button key={tool} type="button" className={styles.card} onClick={() => { setActive(i); if (!authenticated) setOpen(true); }}><span className={styles.cardMark} aria-hidden="true">{['↗', '▣', '◎'][i]}</span><span className={styles.cardTitle}>{tool}</span><span className={styles.muted}>{descriptions[i]}</span></button>)}</div>
    <div hidden={!authenticated}><Workspace active={active} onActiveChange={setActive} /></div>
    <footer className={styles.footer}>{'Stay Safe · Осознанность — ваша первая линия защиты. Эвристики показывают признаки риска, а не устанавливают факт мошенничества.'}</footer>
    <Auth open={open} onClose={() => setOpen(false)} onComplete={() => { setAuthenticated(true); setOpen(false); }} />
  </section>;
};
export default StaySafeAntifraudApp;
