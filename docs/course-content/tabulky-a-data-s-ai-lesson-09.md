# Tabulky a data s AI - Lekce 9

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 9
- Název: Kontrola: kontrolní součty, „ukaž postup“, list Poznámky k datům
- Předmět e-mailu: Lekce 9: Jak po AI zkontrolovat tabulku dřív, než ji pošlete dál
- Preheader: Kontrolní součty, otázka „ukaž postup“ a list Poznámky k datům, který vám kryje záda.
- Délka čtení: 7 minut
- Ověření faktů: Pracuje s vlastními soubory ze sady statistiky.zip (Zdroj: ČSÚ, CC BY 4.0) a ilustruje pasti na datech ze sady rozpocet-praha.zip (CC0; částky v tis. Kč, rozlišení položek 1xxx–4xxx příjmy, 5xxx–6xxx výdaje, 8xxx financování, pouze MHMP bez městských částí).

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Celý kurz jsme k výsledkům přidávali drobné kontroly. Dnes z nich uděláme pevný návyk, který zabere dvě minuty a ušetří vás trapných oprav před šéfem, klientem nebo ředitelem školy. V tabulkách totiž nejhorší nejsou chyby, které vyhodí červené hlášení – nejhorší jsou chyby, které vypadají jako úplně normální, uvěřitelné číslo.</p>

<p>Dnes do své tabulky přidáte samostatný list <strong>Poznámky k datům</strong> s kontrolními součty a naučíte se jednoduchý auditní postup, který můžete použít na každou tabulku zpracovanou s pomocí AI.</p>

<h3><strong>1. Tři nenápadné chyby, které vypadají jako správné číslo</strong></h3>

<p>Podívejme se na chyby, které se v datech stávají nejčastěji – i když AI spustila kód a spočítala všechno matematicky správně:</p>

<ul>
  <li><p><strong>Záměna jednotek.</strong> V souborech z cvičné sady <a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/rozpocet-praha.zip">Rozpočet Prahy (ZIP)</a> jsou částky v <strong>tisících korun</strong>. Když si toho nevšimnete, napíšete do zprávy rozpočet v milionech místo v miliardách – o tři řády vedle.</p></li>
  <li><p><strong>Smíchání různých kategorií do jednoho součtu.</strong> Ve stejném rozpočtu Prahy jsou v jedné tabulce pohromadě příjmy (položky 1xxx–4xxx), výdaje (5xxx–6xxx) i financování (8xxx). Kdo prostě sečte celý sloupec <em>rozpocet_schvaleny</em>, dostane nesmyslný součet příjmů a výdajů dohromady.</p></li>
  <li><p><strong>Tichá změna rozsahu dat.</strong> Zapomenete zmínit, že rozpočet Prahy obsahuje jen Magistrát bez městských částí, nebo že u inflace jste použili meziroční index za jeden měsíc, ne celoroční průměr. Číslo samo může být přesné, ale čtenář ho pochopí jinak, než bylo spočítáno.</p></li>
</ul>

<h3><strong>2. Čtyřbodový audit každé tabulky od AI</strong></h3>

<p>Než tabulku nebo číslo komukoli pošlete, projděte čtyři kroky:</p>

<ol>
  <li><p><strong>Kontrolní součty (křížová kontrola).</strong> Sedí celkový součet a počet řádků proti původnímu zdroji? U spojených tabulek sedí oba vstupní soubory?</p></li>
  <li><p><strong>Řádová kontrola (selský rozum).</strong> Dává číslo smysl v reálném světě? Má Česko kolem 10,9 milionu obyvatel, průměrná mzda desítky tisíc korun a rozpočet hlavního města přes sto miliard? Kdyby vyšlo 109 milionů nebo 4 500 Kč, okamžitě zbystřete.</p></li>
  <li><p><strong>Namátková kontrola tří řádků.</strong> Vyberte první řádek, jeden řádek uprostřed (vaši obec) a poslední řádek – a ověřte je v původním souboru.</p></li>
  <li><p><strong>Otázka „ukaž postup a omezení“.</strong> Nechte AI krátce sepsat, co z dat vyřadila, jaké filtry použila a jaká jsou omezení výsledku.</p></li>
</ol>

<h3><strong>3. List „Poznámky k datům“ jako součást každého souboru</strong></h3>

<p>Když za půl roku otevřete vlastní tabulku, nebudete si pamatovat, ze kterého souboru čísla pocházejí ani proč jste vyřadili řádky okresů. Přidání druhého listu <strong>Poznámky k datům</strong> tenhle problém řeší jednou provždy. Stačí na něj dát pět věcí: <strong>zdroj a datum stažení, co bylo filtrováno nebo odstraněno, definice výpočtů, tabulka kontrolních součtů (původní vs. výsledek) a známá omezení dat</strong>.</p>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Nahrajte</strong> do chatu svůj soubor se vzorci z lekce 8 (<em>obec-srovnani-vzorce.xlsx</em>) a k tomu původní spojenou tabulku (<em>obyvatele-obci-2024-2025.xlsx</em>) – obojí ze sady ČSÚ (Zdroj: ČSÚ). <strong>Praktická poznámka:</strong> pokud soubor XLSX se vzorci vytvořený AI nahráváte zpět do AI k další kontrole, nejprve ho otevřete v Excelu a uložte – jinak nemusí obsahovat uložené vypočtené hodnoty a AI může číst prázdné buňky.</p></li>
  <li><p><strong>Nechte AI provést kontrolu a doplnit do souboru druhý list Poznámky k datům:</strong></p></li>
</ol>

<p><strong>Udělej kontrolní audit souboru obec-srovnani-vzorce.xlsx proti tabulce obyvatele-obci-2024-2025.xlsx (Zdroj: ČSÚ).<br>
1. Ukaž mi přesný postup, jak byla vybrána moje obec [vaše obec] a 9 srovnávaných obcí.<br>
2. Zkontroluj a vypiš: počet řádků, že v tabulce nejsou duplicity kódů obcí, že všechny vzorce vrací správné hodnoty bez chyb a že součet obyvatel 10 vybraných obcí v roce 2024 i 2025 přesně sedí na součet stejných 10 obcí v tabulce obyvatele-obci-2024-2025.xlsx.<br>
3. Přidej do souboru druhý list s názvem „Poznámky k datům“, který bude přehledně obsahovat:<br>
   - Zdroj dat a licenci (Zdroj: ČSÚ, Počet obyvatel v obcích k 1. 1. 2024 a 1. 1. 2025, licence CC BY 4.0)<br>
   - Použité filtry a postup výpočtu (včetně upozornění, že procentní změna skupiny se počítá ze součtů)<br>
   - Malou tabulku kontrolních součtů (kontrola, očekávaná hodnota, zjištěná hodnota, stav OK / CHYBA) s živými vzorci odkazujícími na první list<br>
   - Omezení dat (např. stav k 1. 1. daného roku, bez rozlišení příčin změny).<br>
4. Ulož aktualizovaný soubor ke stažení jako obec-srovnani-s-kontrolou.xlsx.</strong></p>

<ol>
  <li><p><strong>Stáhněte si</strong> <em>obec-srovnani-s-kontrolou.xlsx</em>, otevřete druhý list <em>Poznámky k datům</em> a ověřte, že všechny kontroly hlásí <strong>OK</strong> a že na prvním listu zůstaly zachovány živé vzorce.</p></li>
  <li><p><strong>Zkuste záměrnou sabotáž:</strong> na prvním listu na vteřinu přepište jeden počet obyvatel – přepne se na listu <em>Poznámky k datům</em> kontrolní součet na rozdíl nebo CHYBA? Pak změnu vraťte zpět přes Ctrl+Z.</p></li>
</ol>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> list <em>Poznámky k datům</em> s kontrolními součty proti účetní uzávěrce dává vašim tabulkám okamžitou důvěryhodnost – auditor, controller i nadřízený vidí, odkud čísla přišla a že sedí na haléř.</p></li>
  <li><p><strong>Učitelé:</strong> když z veřejných dat (třeba z Rozpočtu Prahy nebo dat ČSÚ) připravujete podklady do hodiny, krátká poznámka o zdroji a jednotkách naučí studenty dobrému návyku při čtení statistik.</p></li>
  <li><p><strong>Živnostníci:</strong> u ročního přehledu pro daňové přiznání si nechte udělat kontrolní řádek „součet bankovních příjmů minus součet vystavených a uhrazených faktur = 0“. Jakákoli nenulová částka hned ukáže zapomenutý doklad.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Má váš soubor <em>obec-srovnani-s-kontrolou.xlsx</em> dva listy: data se vzorci a list <em>Poznámky k datům</em>?</p></li>
  <li><p>Jsou na listu <em>Poznámky k datům</em> kontrolní součty propojené vzorci s prvním listem a hlásí všechny OK?</p></li>
  <li><p>Ověřili jste zkušební úpravou čísla, že kontrola skutečně odhalí změnu?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Nejnebezpečnější chyby v tabulkách nevyhodí červenou hlášku – jsou to záměny jednotek, smíchané kategorie a tiché filtry.</p></li>
  <li><p>Čtyřbodový audit (kontrolní součty, selský rozum, tři namátkové řádky, „ukaž postup“) zabere dvě minuty a zachytí většinu chyb.</p></li>
  <li><p>List <em>Poznámky k datům</em> chrání vás i kolegy, když tabulku otevřete za půl roku.</p></li>
</ul>

<p>Zítra nás čeká závěrečná desátá lekce: ze všech připravených tabulek a grafů složíme čistý jednostránkový přehled <strong>Moje obec v číslech</strong> a uložíme si zadání, které příští rok jen znovu spustíte s novými daty.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f9-q1",
  "question": "V tabulce Rozpočtu Prahy jste sečetli celý sloupec rozpocet_schvaleny a vyšlo vám vysoké číslo, ale AI nehlásí žádnou chybu výpočtu. Jakou skrytou past jste mohli přehlédnout?",
  "options": [
    { "id": "a", "text": "Kód v Pythonu při sčítání CSV automaticky zaokrouhluje částky na celé miliony a mění součet." },
    { "id": "b", "text": "Ve sloupci se míchají příjmy, výdaje i financování a částky jsou v tis. Kč, ne v celých korunách." },
    { "id": "c", "text": "Středník navíc na konci každého řádku CSV způsobil, že AI sečetla každou rozpočtovou položku dvakrát." }
  ],
  "correct_option_id": "b",
  "explanation": "Matematicky správný součet může být věcně úplně špatně, když smícháte příjmy s výdaji nebo přehlédnete jednotky (tisíce Kč). Právě proto je nutný čtyřbodový audit a list Poznámky k datům."
}
```
