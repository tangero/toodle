/**
 * Podepsané odkazy z e-mailů (HMAC-SHA256), které fungují bez přihlášení.
 *
 * Token má tvar `<id>.<podpis hex>`. Každý účel podepisuje jinou zprávu, takže token
 * vydaný pro jeden účel neprojde ověřením pro jiný:
 * - `course`: odhlášení z kurzu, id = zápis. Podepisuje se holé id – tak vznikaly tokeny
 *   od začátku a odkazy v už odeslaných e-mailech musí dál platit.
 * - `promo`:  odhlášení nabídek dalšího vzdělávání, id = uživatel. Zpráva `promo:<id>`.
 * - `rating`: hodnocení kurzu, id = zápis. Zpráva `rating:<id>`.
 *
 * Dva účely nesou vedle zápisu i id lekce, token má tvar `<id zápisu>.<id lekce>.<podpis hex>`:
 * - `feedback`: zpětná vazba na srozumitelnost lekce, zpráva `feedback:<id zápisu>:<id lekce>`,
 * - `next`: „Mám přečteno, pošlete další lekci“ u kurzů na potvrzení, zpráva `next:<id zápisu>:<id lekce>`.
 *   Platí jen pro lekci, kterou čtenář dostal naposledy, takže jedním odkazem nejde proklikat celý kurz.
 */
export type TokenPurpose = 'course' | 'promo' | 'rating';

/** ID jsou ULID: jen písmena, číslice, pomlčka a podtržítko. Dvojtečka v id by dovolila účel podvrhnout. */
const ID_RE = /^[A-Za-z0-9_-]{1,64}$/;
const MAX_TOKEN_LENGTH = 200;

function signedMessage(purpose: TokenPurpose, id: string): string {
  return purpose === 'course' ? id : `${purpose}:${id}`;
}

export async function createSignedToken(purpose: TokenPurpose, id: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(signedMessage(purpose, id)));
  const sigHex = Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
  return `${id}.${sigHex}`;
}

/** Vrátí id, pro které byl token vydán, nebo null (jiný účel, poškozený token, cizí klíč). */
export async function verifySignedToken(purpose: TokenPurpose, token: string, secret: string): Promise<string | null> {
  if (typeof token !== 'string' || token.length > MAX_TOKEN_LENGTH) return null;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return null;
  const id = token.slice(0, dot);
  if (!ID_RE.test(id)) return null;
  const expected = await createSignedToken(purpose, id, secret);
  return timingSafeEqual(expected, token) ? id : null;
}

/** Odhlášení z kurzu (id zápisu). */
export function createUnsubscribeToken(enrollmentId: string, jwtSecret: string): Promise<string> {
  return createSignedToken('course', enrollmentId, jwtSecret);
}

export function verifyUnsubscribeToken(token: string, jwtSecret: string): Promise<string | null> {
  return verifySignedToken('course', token, jwtSecret);
}

/** Odhlášení nabídek dalšího vzdělávání (id uživatele). Lekce chodí dál. */
export function createPromoOptOutToken(userId: string, jwtSecret: string): Promise<string> {
  return createSignedToken('promo', userId, jwtSecret);
}

export function verifyPromoOptOutToken(token: string, jwtSecret: string): Promise<string | null> {
  return verifySignedToken('promo', token, jwtSecret);
}

/** Odkaz na hodnocení kurzu (id zápisu). */
export function createRatingToken(enrollmentId: string, jwtSecret: string): Promise<string> {
  return createSignedToken('rating', enrollmentId, jwtSecret);
}

export function verifyRatingToken(token: string, jwtSecret: string): Promise<string | null> {
  return verifySignedToken('rating', token, jwtSecret);
}

async function hmacHex(message: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw', encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return Array.from(new Uint8Array(sig)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

type PairPurpose = 'feedback' | 'next' | 'quiz';

async function createPairToken(purpose: PairPurpose, enrollmentId: string, lessonId: string, jwtSecret: string): Promise<string> {
  if (!ID_RE.test(enrollmentId) || typeof lessonId !== 'string' || !ID_RE.test(lessonId)) {
    throw new Error('Neplatné id zápisu nebo lekce pro token.');
  }
  const sig = await hmacHex(`${purpose}:${enrollmentId}:${lessonId}`, jwtSecret);
  return `${enrollmentId}.${lessonId}.${sig}`;
}

async function verifyPairToken(
  purpose: PairPurpose,
  token: string,
  jwtSecret: string,
): Promise<{ enrollmentId: string; lessonId: string } | null> {
  if (typeof token !== 'string' || token.length > MAX_TOKEN_LENGTH) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [enrollmentId, lessonId] = parts;
  if (!ID_RE.test(enrollmentId) || !ID_RE.test(lessonId)) return null;
  const expected = await createPairToken(purpose, enrollmentId, lessonId, jwtSecret);
  return timingSafeEqual(expected, token) ? { enrollmentId, lessonId } : null;
}

/**
 * Odkaz na zpětnou vazbu ke srozumitelnosti jedné lekce (id zápisu + id lekce).
 * Podepisuje se stálé id lekce, ne její pozice: mazání v adminu lekce přečísluje
 * a už odeslaný odkaz by pak hodnotil jinou lekci.
 * Tečka mezi oběma id zaručuje, že token neprojde ověřením jednoduchých účelů:
 * ty berou jako id vše před poslední tečkou a tečku v id nepovolují.
 */
export function createFeedbackToken(enrollmentId: string, lessonId: string, jwtSecret: string): Promise<string> {
  return createPairToken('feedback', enrollmentId, lessonId, jwtSecret);
}

export function verifyFeedbackToken(token: string, jwtSecret: string): Promise<{ enrollmentId: string; lessonId: string } | null> {
  return verifyPairToken('feedback', token, jwtSecret);
}

/** Odkaz „pošlete další lekci“ z e-mailu lekce a z připomínky (id zápisu + id dočtené lekce). */
export function createNextLessonToken(enrollmentId: string, lessonId: string, jwtSecret: string): Promise<string> {
  return createPairToken('next', enrollmentId, lessonId, jwtSecret);
}

export function verifyNextLessonToken(token: string, jwtSecret: string): Promise<{ enrollmentId: string; lessonId: string } | null> {
  return verifyPairToken('next', token, jwtSecret);
}

/** Odkaz na kontrolní mikro-otázku k lekci (id zápisu + id lekce, bez přihlášení). */
export function createQuizToken(enrollmentId: string, lessonId: string, jwtSecret: string): Promise<string> {
  return createPairToken('quiz', enrollmentId, lessonId, jwtSecret);
}

export function verifyQuizToken(token: string, jwtSecret: string): Promise<{ enrollmentId: string; lessonId: string } | null> {
  return verifyPairToken('quiz', token, jwtSecret);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
