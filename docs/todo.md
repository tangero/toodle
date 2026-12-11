# Úkoly a předávka

## Kde jsme skončili

**2026-12-11** · session `9a48105b-d10e-496f-98ff-344e17c8f71a` · větev `main` @ `6a45226` (před commitem této předávky) · prompty 10/10

**Na čem se dělalo:** Příprava čtvrté vlny pozvánek (`vlna4-2026-12`, 1 000 lidí), rozbor odpovědí na srozumitelnost a průběhu kurzů z produkční D1 a oprava tří lekcí podle připomínek čtenářů.

**Rozdělané:** nic v kódu, vše sloučené a nasazené.
- PR #18 (vlna 4 v `CAMPAIGNS`) je sloučený a nasazený, Worker `d26d0074`. Příjemce zmrazil Patrick. Dotaz potvrdil 1 000 čekajících, nikdo z nich nemá odhlášené nabídky ani smazaný účet a nikdo nebyl v jiné vlně. **Rozesílka zatím neproběhla.**
- PR #19 (lekce) je sloučený a naimportovaný do produkce. Dotaz potvrdil verzi 2 a nový text u těchto lekcí:
  - Začínáme s ChatGPT L6: cesta k vlastním pokynům.
  - Claude jako pracovní agent L3: vnější složka `neuklizena-slozka` proti originálu uvnitř.
  - Od chatu k výstupům L6: kdy AI počítá a kdy odhaduje.

**První krok příště:** Zeptat se Patricka, jestli už vlna 4 odešla.
- Pokud odešla, zkontrolovat nedoručené pozvánky a stížnosti na spam (`/admin/pozvanka?kampan=vlna4-2026-12`, nebo dotaz na `campaign_recipients.bounced_at` / `complained_at` pro `vlna4-2026-12`).
- Pokud neodešla, připomenout kontrolu textu: viz Čeká na uživatele.

**Důsledky dnešních rozhodnutí:**
- Vlna 4 nemá uložený vlastní text, platí `DEFAULT_INVITATION_MD`. Upravený text má jen vlna 3 a do nové vlny se sám nepřenese.
- Náhledový text pozvánky slibuje „Čtyři nové kurzy“. To sedí, dokud jsou zveřejněné právě čtyři kurzy. Kurzy `ai-pro-ucitele` a `tabulky-a-data-s-ai` jsou koncepty. Po zveřejnění některého z nich je potřeba náhledový text v editoru upravit.
- Úpravy lekcí dostanou jen čtenáři, kterým lekce teprve přijde. Odpovědi na srozumitelnost se ukládají k verzi 2, takže na `/admin/srozumitelnost` půjde porovnat verze 1 a 2.
- `npx wrangler deploy` tentokrát klasifikátor pustil (`docs/gotchas.md`, Pracovní postup).

**Čeká na uživatele:**
1. Rozeslat vlnu 4 na `/admin/pozvanka?kampan=vlna4-2026-12`. Postup:
   - Upravit text. Pokud vychází z vlny 3, přeformulovat oslovení „jako jedněm z prvních“.
   - Poslat si zkušební e-mail.
   - Spustit rozesílku.
2. Projít a odeslat 10 konceptů odpovědí na připomínky (`/admin/odpovedi`). Patrick je procházel souběžně, výsledek session nezná.
3. Rozhodnout, co s malým zájmem o závěrečný test a hodnocení kurzu (viz Otevřené otázky).

**Rozbor ze dne 11. 12. 2026:** dotazy do produkce. Nezapočítaný je týmový zápis a lekce odeslané v posledních 2 dnech.
- Odpovědi:
  - 211 odpovědí od 53 lidí ze 131, kteří kurz začali.
  - „Rozuměl jsem“ podle kurzu: ChatGPT 66/67, Od chatu 43/44, Claude 41/50, Bezpečně 49/50.
  - Ochota odpovídat klesá s každou lekcí, u kurzu ChatGPT z 38 % u L1 na 13 % u L9.
- Kurz Claude (on_click):
  - Uvázlo 43 zápisů, z toho 29 hned po L1.
  - L2 dostalo jen 25 z 61 příjemců L1.
- Testy: Bezpečně 6 z 31 dokončených, Od chatu 4 z 32.
- Hodnocení kurzu: 3 ze 45 žádostí.

**Neověřeno:**
- Vlnu 4 v adminu za přihlášením nikdo neviděl. Prohlížeč nebyl připojený, ověřený je jen build a přesměrování na přihlášení.
- Po opravách nálezů Codexu v PR #19 (commit `7983646`) už nové review neproběhlo.
- V ChatGPT L6 je umístění profilu „vlevo dole“ napsané podle rozhraní, nápověda OpenAI ho neuvádí.
- Starší body platí dál, tato session je neřešila:
  - Lekce nikdo neprošel v ChatGPT ani v Claude.
  - Právník neviděl AI Act ani zásady zpracování údajů.
  - E-maily nejsou ověřené v Outlooku.
- Meze této předávky:
  - Proběhla jedna kompaktace, přepis jsem přečetl celý.
  - Nečetl jsem 51 bloků myšlení a 12,2 kB zkrácených výstupů nástrojů.
  - Zprávu subagenta k nápovědě OpenAI přepis neobsahuje.

## Otevřené otázky

- **Prahy pro „k přepisu“** (20 odpovědí a 15 % u kurzů na potvrzení, 10 odpovědí a 30 % u denních) jsou odhad bez dat. Upraví se podle prvních týdnů provozu; konstanty jsou v `src/lib/feedback.ts` (`REWRITE_THRESHOLDS`).
- **Právní posouzení zásad zpracování údajů** a formulace při zápisu („Součástí lekcí je krátká nabídka…“). Spuštěno s návrhem, právník je neviděl.
- **Proč lidé nedělají závěrečný test a hodnocení kurzu** (11. 12. 2026: test udělalo 6 z 31 a 4 z 32 lidí, kterým odešla poslední lekce, hodnocení přišla 3 ze 45 žádostí). Chybí, kolik lidí poslední lekci opravdu přečetlo: u kurzů `next_workday` znamená stav `completed` jen to, že lekce odešla. Rozhodne Patrick, jestli test a žádost o hodnocení zviditelnit.
- **Otevření e-mailů se neměří.** `email_log.opened_at` je u všech 1 079 lekcí prázdné. Nevíme, jestli je v Resendu vypnuté sledování otevření, nebo webhook událost `email.opened` neodebírá. Zjistí se v nastavení domény a webhooku v Resendu. Do té doby se ticho nesmí vykládat jako nečtení.
- **Paměť a projekty na bezplatném účtu ChatGPT v Česku:** nápověda OpenAI si odporuje. Zjistí se průchodem lekcí 6, 8 a 13 na bezplatném účtu.

## Udělat později

- **Zeptat se lidí, kteří uvázli po 1. lekci kurzu Claude jako pracovní agent** (rozhodnuto 11. 12. 2026). Jde o 29 ze 43 uvázlých zápisů a data neříkají proč. Možné příčiny jsou náročnost (instalace aplikace, pracovní složka), přehlédnuté tlačítko „Mám přečteno“, nebo zápis jen ze zájmu o nabídku v pozvánce. Poslat jim jednu krátkou otázku. Je to e-mail zákazníkům, text i odeslání schvaluje a spouští Patrick. Výběr: zápisy kurzu `claude-pracovni-agent` ve stavu `stalled` s `current_lesson = 2`.
- **Zranitelné závislosti.** GitHub (Dependabot) hlásí na `main` 102 zranitelností (3 kritické, 45 vysokých, stav 11. 12. 2026). Projít kritické a vysoké (`npm audit`, https://github.com/tangero/toodle/security/dependabot), zjistit, které se týkají kódu Workeru v produkci a které jen nástrojů pro vývoj (`npm audit --omit=dev`), a aktualizovat. Po aktualizaci `npm test`, `npm run check`, `npm run build`.
- **Zpětná vazba, fáze 2:** návrh přepisu lekce jazykovým modelem, schválení v adminu, znovuposlání přepsané lekce čtenářům, kteří ji označili. Data jsou připravená (`lessons.version`, `lesson_feedback.resent_version`). Zadání: `docs/zpetna-vazba-srozumitelnost.md`, část „Přepis lekce“.
- **Admin v novém vzhledu.** Schváleno, neuděláno; admin jede na Tailwindu a na telefonu se roztahuje kvůli pevnému postrannímu panelu.
- **PDF certifikát** má nové jméno, ale staré písmo (Plus Jakarta Sans v `src/assets/fonts`). IBM Plex by se muselo stáhnout z internetu, k tomu je potřeba Patrickův souhlas.
- **Měření návštěvnosti** (Cloudflare Web Analytics, bez cookies). Schváleno, vyžaduje založení v Cloudflare dashboardu; pak doplnit do zásad.
- **Zobrazení hodnocení kurzů na webu.** Sbírají se, přehled je v `/admin/hodnoceni`, veřejně se neukazují.
- **Lekce 8 kurzu Začínáme s ChatGPT** opakuje nastavení trénování, které zavádí lekce 5; stačí odkázat zpět.
- **Kurzy E–I** podle `docs/course-content/rada-dalsi-kurzy.md` nejsou začaté. Kurz C je odložený.
- **Automatické testy doručování:** projekt nemá testovací databázi, logika v `src/lib/enrollment.ts` je bez testů.
- **Odpověď na lekci e-mailem** zpracovaná z příchozí pošty v Resendu (schránka `tereza@skola.aivefirmach.cz` existuje).
