export type Result = { score: number; notes: string[]; domain?: string; prefix?: string; suffix?: string };
const clamp = (n: number) => Math.max(0, Math.min(100, n));
const brands: Record<string, string[]> = { kaspi: ['kaspi.kz'], halyk: ['halykbank.kz', 'halyk.kz'], olx: ['olx.kz', 'olx.ru'], wildberries: ['wildberries.ru', 'wildberries.kz'], ozon: ['ozon.ru', 'ozon.kz'], telegram: ['telegram.org', 't.me'] };
function distance(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { let prev = row[0] ?? 0; row[0] = i;
    for (let j = 1; j <= b.length; j++) { const old = row[j] ?? 0; row[j] = Math.min(old + 1, (row[j - 1] ?? 0) + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = old; }
  } return row[b.length] ?? 0;
}
export function analyzeUrl(input: string): Result {
  const notes: string[] = []; let score = 0;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(input.trim()) ? input.trim() : `https://${input.trim()}`);
    if (!['http:', 'https:'].includes(url.protocol) || !url.hostname.includes('.') && !url.hostname.includes(':')) throw new Error();
    const host = url.hostname.toLowerCase().replace(/\.$/, '');
    const labels = host.split('.'); const last = labels.at(-1) ?? '';
    const multipart = /\.(co\.uk|com\.(au|br|tr)|org\.uk)$/.test(host);
    const domain = labels.slice(multipart ? -3 : -2).join('.');
    const add = (points: number, message: string) => { score += points; notes.push(message); };
    if (url.protocol !== 'https:') add(20, 'Нет HTTPS: данные могут передаваться без шифрования.');
    if (/^\d+\.\d+\.\d+\.\d+$/.test(host) || host.includes(':')) add(40, 'Вместо доменного имени используется IP-адрес.');
    if (host.includes('xn--')) add(35, 'Punycode: возможны похожие символы другого алфавита.');
    if (['top', 'xyz', 'click', 'work', 'zip', 'cam', 'rest', 'buzz'].includes(last)) add(20, 'Доменная зона часто встречается в подозрительных ссылках; сама по себе не доказывает обман.');
    if (url.username || url.password) add(35, 'Есть данные перед @: настоящий адрес находится после @.');
    if (labels.length > 4) add(15, 'Много поддоменов: бренд в начале адреса не подтверждает владельца.');
    for (const [brand, official] of Object.entries(brands)) {
      const normalized = host.replace(/[0]/g, 'o').replace(/[1]/g, 'l').replace(/-/g, '');
      const stem = labels.at(-2) ?? '';
      if (!official.some(d => host === d || host.endsWith(`.${d}`)) && (normalized.includes(brand) || distance(stem, brand) <= (brand.length > 4 ? 2 : 1))) add(45, `Возможная имитация ${brand}: адрес не входит в известные официальные домены.`);
    }
    if (/login|verify|pay|secure|bonus/i.test(url.pathname + url.search)) add(10, 'Ссылка содержит слова оплаты или подтверждения. Проверяйте запрос независимо.');
    if (!notes.length) notes.push('Явных признаков в адресе не найдено. Это не проверка репутации и не гарантия безопасности.');
    notes.push('Откройте сервис самостоятельно через официальное приложение; не вводите коды и данные карты по чужой ссылке.');
    return { score: clamp(score), notes, domain, prefix: host.slice(0, host.length - domain.length), suffix: url.pathname + (url.search ? '?…' : '') };
  } catch { return { score: 100, notes: ['Не удалось распознать HTTP(S)-адрес. Проверьте формат ссылки.'] }; }
}
export function analyzeMessage(text: string): Result {
  const rules: Array<[RegExp, number, string]> = [
    [/срочно|немедленно|последний шанс|через \d+ минут/iu, 20, 'Давление временем.'],
    [/код.{0,20}(смс|sms)|(?:смс|sms).{0,20}код|cvv|парол/iu, 35, 'Запрос секретного кода или пароля.'],
    [/выигр|приз|подарок|бесплатн.{0,15}(деньги|выплат)/iu, 20, 'Обещание лёгкой выгоды.'],
    [/предоплат|безопасн.{0,10}сч[её]т|комисси|переведите|заблокирован/iu, 25, 'Деньги, комиссия или угроза блокировки.']
  ];
  const notes: string[] = []; let score = 0;
  for (const [re, points, note] of rules) if (re.test(text)) { score += points; notes.push(note); }
  const links = text.match(/(?:https?:\/\/|www\.)[^\s<>]+/giu) ?? [];
  for (const link of links) { const result = analyzeUrl(link.replace(/[),.!?;]+$/, '')); score = Math.max(score, result.score); notes.push(`Ссылка: ${link}`, ...result.notes); }
  if (!notes.length) notes.push('Типичные триггеры не найдены; подтвердите отправителя по независимому каналу.');
  notes.push('Не отвечайте кодами. Свяжитесь с организацией по номеру из её официального приложения.');
  return { score: clamp(score), notes };
}
export function analyzeReviews(text: string): Result {
  const reviews = text.split(String.fromCharCode(10)).map(s => s.trim().toLowerCase()).filter(Boolean);
  const normalized = reviews.map(s => s.replace(/[^\p{L}\p{N}\s]/gu, '').replace(/\s+/g, ' '));
  const duplicates = normalized.length - new Set(normalized).size;
  const generic = reviews.filter(s => /вс[её] (супер|отлично)|рекомендую|лучший|отличный (товар|продавец)/u.test(s)).length;
  const downsides = reviews.filter(s => /но |минус|недостат|однако|не понрав/u.test(s)).length;
  const phrases = new Map<string, number>();
  for (const review of normalized) { const words = review.split(' '); const unique = new Set(words.slice(0, -3).map((_, i) => words.slice(i, i + 4).join(' '))); for (const phrase of unique) phrases.set(phrase, (phrases.get(phrase) ?? 0) + 1); }
  const repeated = [...phrases.values()].some(n => n > 1);
  return { score: clamp(duplicates * 25 + (repeated ? 20 : 0) + (generic / Math.max(1, reviews.length) > .5 ? 25 : 0) + (downsides === 0 ? 15 : 0)), notes: [`Отзывов: ${reviews.length}; полных повторов: ${duplicates}.`, `Повторяющиеся фразы: ${repeated ? 'есть' : 'не обнаружены'}.`, `Общая похвала: ${generic}; упоминания недостатков: ${downsides}.`, reviews.length < 3 ? 'Слишком мало отзывов для уверенного вывода: добавьте минимум три, каждый с новой строки.' : 'Это языковые признаки, а не доказательство накрутки. Сравните независимые площадки и даты публикаций.'] };
}
export const riskLabel = (score: number) => score >= 65 ? 'Высокий риск' : score >= 30 ? 'Требует внимания' : 'Мало признаков риска';
