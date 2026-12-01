import { baseTemplate, button, courseUnsubscribeLine, P } from './base';
import { escapeHtml } from '../escape';

export interface ReminderEmailParams {
  courseTitle: string;
  /** Pozice lekce, kterou čtenář dostal naposledy (current_lesson - 1). */
  lastLessonPosition: number;
  /** Odkaz /dalsi-lekce/[token] k naposledy odeslané lekci; pošle další bez přihlášení. */
  nextLessonUrl: string;
  enrollmentId: string;
  appUrl: string;
  unsubscribeToken: string;
  /** Druhá a poslední připomínka (týden po první). */
  final?: boolean;
}

/** Připomínka u kurzů na potvrzení: čtenář si o další lekci několik dní neřekl. */
export function reminderEmail(p: ReminderEmailParams): string {
  const intro = p.final
    ? `v kurzu <strong>${escapeHtml(p.courseTitle)}</strong> jste naposledy dostali lekci ${p.lastLessonPosition}. Tohle je poslední připomínka, pak už vám psát nebudeme. Kurz na vás počká a pokračovat můžete kdykoli.`
    : `v kurzu <strong>${escapeHtml(p.courseTitle)}</strong> jste naposledy dostali lekci ${p.lastLessonPosition}. Další lekce chodí, až si o ni řeknete, abyste měli čas si úkol z lekce vyzkoušet.`;
  return baseTemplate(
    `Pokračujte v kurzu ${p.courseTitle}`,
    `
    <p style="${P}">Dobrý den,</p>
    <p style="${P}">${intro}</p>
    <p style="${P}">Až budete mít lekci ${p.lastLessonPosition} přečtenou, stačí kliknout na tlačítko. Přihlašovat se nemusíte.</p>
    ${button(p.nextLessonUrl, 'Pošlete mi další lekci')}
    <p style="${P}">Lekci ${p.lastLessonPosition} najdete v e-mailu, který jsme vám poslali, nebo na <a href="${escapeHtml(`${p.appUrl}/profil/kurz/${p.enrollmentId}`)}">stránce kurzu</a>.</p>
    <p style="${P}">Pokud o kurz už nemáte zájem, můžete se z něj odhlásit odkazem níže.</p>
    ${courseUnsubscribeLine(p.appUrl, p.unsubscribeToken)}
    `,
    { appUrl: p.appUrl },
  );
}
