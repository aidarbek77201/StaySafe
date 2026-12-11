import React, { useEffect, useState } from 'react';
import type { Result } from './analyzers';
import { analyzeUrl, analyzeMessage, analyzeReviews, riskLabel } from './analyzers';
import { tools, appChecks, accountChecks, safety } from './tool-data';
import styles from './stay-safe-antifraud-app.module.css';

const LABELS = { tools: 'Инструменты защиты', trust: 'Индекс доверия продавцу', risk: 'Уровень риска' };
type HistoryEntry = { title: string; score: number; date: string };
export const Workspace = ({ active, onActiveChange }: { active: number; onActiveChange: (n: number) => void }) => {
  const [values, setValues] = useState<Record<number, string>>({});
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [notice, setNotice] = useState('');
  const [months, setMonths] = useState(0); const [complaints, setComplaints] = useState(0);
  const [docs, setDocs] = useState(false); const [deal, setDeal] = useState(false); const [details, setDetails] = useState('');
  const [recipient, setRecipient] = useState('Служба поддержки площадки');
  useEffect(() => { try { const data: unknown = JSON.parse(localStorage.getItem('staysafe-history-v1') ?? '[]'); if (Array.isArray(data)) setHistory(data.filter((x): x is HistoryEntry => typeof x === 'object' && x !== null && typeof x.title === 'string' && typeof x.score === 'number' && Number.isFinite(x.score) && typeof x.date === 'string').slice(0, 30)); } catch { setNotice('Локальное хранилище недоступно. История сохранится только до закрытия страницы.'); } }, []);
  const persist = (next: HistoryEntry[]) => { setHistory(next); try { localStorage.setItem('staysafe-history-v1', JSON.stringify(next)); } catch { setNotice('Не удалось сохранить историю в браузере.'); } };
  const value = values[active] ?? '';
  const checklist = active === 1 ? appChecks : accountChecks;
  let result: Result | null = null;
  if (active === 0 && value.trim()) result = analyzeUrl(value);
  if (active === 3 && value.trim()) result = analyzeMessage(value);
  if (active === 4 && value.trim()) result = analyzeReviews(value);
  if (active === 1 || active === 2) result = { score: Math.min(100, checklist.reduce((sum, item, i) => sum + (checks[`${active}-${i}`] ? item.weight : 0), 0)), notes: checklist.filter((_, i) => checks[`${active}-${i}`]).map(item => item.advice) };
  const tenure = Math.min(20, Math.floor(months / 3));
  const trust = Math.max(0, Math.min(100, (docs ? 30 : 0) + tenure + (deal ? 20 : 0) + 30 - complaints * 15));
  const draft = `Кому: ${recipient}

Жалоба на подозрительные действия

${details}

Прошу проверить описанные обстоятельства, сохранить данные переписки и сообщить о результатах. Доказательства: приложу переписку, ссылку на профиль и платёжные документы.

Мои контактные данные: __________________
Дата и подпись: __________________`;
  const save = () => { if (!result) return; persist([{ title: `${tools[active]}${value ? `: ${value.slice(0, 100)}` : ''}`, score: result.score, date: new Date().toISOString() }, ...history].slice(0, 30)); setNotice('Результат сохранён в этом браузере.'); };
  return <div className={styles.workspace}>
    <nav className={styles.nav} aria-label={LABELS.tools}>{tools.map((label, i) => <button key={label} type="button" className={styles.tab} aria-pressed={active === i} onClick={() => onActiveChange(i)}>{label}</button>)}</nav>
    <div className={styles.columns}>
      <section className={styles.panel} aria-label={tools[active]}>
        <p className={styles.eyebrow}>{'ВАША ЦИФРОВАЯ БЕЗОПАСНОСТЬ'}</p><h2 className={styles.sectionTitle}>{tools[active]}</h2>
        <div hidden={![0, 3, 4].includes(active)}>
          <label className={styles.label}>{active === 0 ? 'Ссылка для проверки' : active === 3 ? 'Текст сообщения или SMS' : 'Отзывы — каждый с новой строки'}
            <textarea className={styles.input} rows={active === 0 ? 2 : 5} value={value} onChange={e => setValues(prev => ({ ...prev, [active]: e.target.value }))} spellCheck={false} />
          </label><p className={styles.muted}>{'Анализ обновляется при вводе. Ссылка не открывается; данные не отправляются на сервер.'}</p>
        </div>
        <div hidden={active !== 1 && active !== 2}><p className={styles.muted}>{'Отметьте замеченные признаки. Отсутствие отметок не подтверждает безопасность.'}</p>{checklist.map((item, i) => <label className={styles.check} key={`${active}-${item.label}`}><input type="checkbox" checked={Boolean(checks[`${active}-${i}`])} onChange={e => setChecks({ ...checks, [`${active}-${i}`]: e.target.checked })} />{item.label}</label>)}</div>
        <div hidden={active !== 5}>
          <label className={styles.check}><input type="checkbox" checked={docs} onChange={e => setDocs(e.target.checked)} />{'Документы проверены независимо (+30)'}</label>
          <label className={styles.check}><input type="checkbox" checked={deal} onChange={e => setDeal(e.target.checked)} />{'Доступна защищённая сделка (+20)'}</label>
          <label className={styles.label}>{'Стаж, месяцев (до +20)'}<input className={styles.input} type="number" min="0" max="1200" value={months} onChange={e => setMonths(Math.max(0, Math.min(1200, Number(e.target.value) || 0)))} /></label>
          <label className={styles.label}>{'Подтверждённые жалобы (−15 за каждую)'}<input className={styles.input} type="number" min="0" max="1000" value={complaints} onChange={e => setComplaints(Math.max(0, Math.min(1000, Math.floor(Number(e.target.value) || 0))))} /></label>
          <h3 className={styles.sectionTitle}>{`Индекс доверия: ${trust}/100`}</h3><meter className={styles.meter} min={0} max={100} value={trust} aria-label={LABELS.trust} />
          <p className={styles.muted}>{`Базовые 30 + документы ${docs ? 30 : 0} + стаж ${tenure} + сделка ${deal ? 20 : 0} − жалобы ${complaints * 15}. Это самооценка, не проверенный рейтинг.`}</p>
          <p className={styles.text}>{months < 3 ? 'Новый продавец: короткий стаж не означает обман. Не штрафуем за новизну; выбирайте защищённую сделку.' : 'Проверяйте доказательства независимо; высокий балл не гарантирует честность.'}</p>
        </div>
        <div hidden={active !== 6}><label className={styles.label}>{'Получатель'}<input className={styles.input} value={recipient} onChange={e => setRecipient(e.target.value)} /></label><label className={styles.label}>{'Что произошло: площадка, аккаунт, дата, сумма, обстоятельства'}<textarea className={styles.input} rows={5} value={details} onChange={e => setDetails(e.target.value)} /></label><label className={styles.label}>{'Черновик — можно выделить и скопировать вручную'}<textarea className={styles.input} rows={9} readOnly value={draft} /></label><button className={styles.primary} type="button" onClick={async () => { try { await navigator.clipboard.writeText(draft); setNotice('Черновик скопирован. Жалоба не отправлена.'); } catch { setNotice('Копирование недоступно. Выделите текст черновика и скопируйте вручную.'); } }}>{'Скопировать черновик'}</button></div>
        <div hidden={active !== 7}><ol className={styles.list}>{safety.map(item => <li key={item}>{item}</li>)}</ol></div>
        <div hidden={!result} aria-live="polite" className={styles.result}>
          <h3 className={styles.sectionTitle}>{result ? `${riskLabel(result.score)} · ${result.score}/100` : 'Результат проверки'}</h3>
          <meter className={styles.meter} min={0} max={100} low={30} high={65} optimum={0} value={result?.score ?? 0} aria-label={LABELS.risk} />
          <p className={styles.domain} hidden={!result?.domain} dir="ltr">{result?.prefix}<strong>{result?.domain}</strong>{result?.suffix}</p>
          <p className={styles.muted} hidden={!result?.domain}>{'Выделен домен по структуре адреса. Для редких составных зон граница может отличаться; проверяйте весь хост.'}</p>
          <ul className={styles.list}>{result?.notes.map((note, i) => <li key={`${i}-${note}`}>{note}</li>)}</ul><button className={styles.secondary} type="button" onClick={save}>{'Сохранить проверку'}</button>
        </div>
        <p role="status" className={styles.muted}>{notice}</p>
      </section>
      <aside className={styles.history}><h2 className={styles.sectionTitle}>{'История проверок'}</h2><p className={styles.muted}>{'Только в этом браузере. Не сохраняйте конфиденциальные данные.'}</p><p hidden={history.length > 0} className={styles.muted}>{'Здесь появятся сохранённые проверки.'}</p><ul className={styles.historyList}>{history.map((item, i) => <li className={styles.historyItem} key={`${item.date}-${i}`}><p className={styles.text}>{item.title}</p><p className={styles.muted}>{`${riskLabel(item.score)} · ${item.score}/100 · ${item.date.slice(0, 10)}`}</p></li>)}</ul><button type="button" className={styles.secondary} onClick={() => { persist([]); setNotice('История очищена.'); }}>{'Очистить историю'}</button></aside>
    </div>
  </div>;
};
