# Tabulky a data s AI - Lekce 7

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 7
- Název: Graf, který nelže: typ grafu, osy, popisky, zdroj
- Předmět e-mailu: Lekce 7: Jak s AI vytvořit graf, který nelže
- Preheader: Oříznutá osa, špatný typ grafu a chybějící zdroj. Pět pravidel pro dva čisté grafy k vašim datům.
- Délka čtení: 7 minut
- Ověření faktů: Pracuje s vyčištěnými daty ze sady statistiky.zip (inflace-2020-2025-ciste.xlsx, mzdy-odvetvi-2020-2025-dlouhe.xlsx, obyvatele-obci-2024-2025.xlsx; Zdroj: ČSÚ, CC BY 4.0).

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>AI umí nakreslit líbivý graf za pět vteřin. Jenže právě tady vzniká nejvíc nenápadných chyb: uříznutá svislá osa udělá z dvouprocentního rozdílu dramatický pád, spojnicový graf spojí nesouvisející kategorie, popisky se překrývají a pod grafem chybí jednotky i zdroj dat.</p>

<p>Dnes vytvoříte <strong>dva čisté grafy</strong> pro svůj miniprojekt <strong>Moje obec v číslech</strong> – a naučíte se pět pravidel, podle kterých každý graf od AI zkontrolujete za minutu.</p>

<h3><strong>1. Správný typ grafu pro správný typ otázky</strong></h3>

<p>Když AI neřeknete typ grafu, často vybere koláčový graf s deseti dílky, ve kterém se nedá nic přečíst. V devadesáti procentech pracovních situací si vystačíte se dvěma typy:</p>

<ul>
  <li><p><strong>Čárový (spojnicový) graf</strong> pro <strong>vývoj v čase</strong> – třeba meziroční inflaci 2020 až 2025 nebo vývoj mezd po letech. Oko hned vidí směr, vrchol i pokles.</p></li>
  <li><p><strong>Vodorovný sloupcový (pruhový) graf</strong> pro <strong>srovnání kategorií</strong> – třeba průměrné mzdy ve vybraných odvětvích nebo srovnání počtu obyvatel vaší obce s podobně velkými obcemi. Vodorovné pruhy mají jednu velkou výhodu: dlouhé české názvy odvětví se na ně pohodlně vejdou bez krkolomného naklánění textu.</p></li>
</ul>

<p>Koláčový graf použijte jen tehdy, když máte 2 až 4 části jednoho celku (součet musí být 100 %). Na srovnání patnácti položek nepatří.</p>

<h3><strong>2. Pět věcí, které zkontrolujete na každém grafu od AI</strong></h3>

<ol>
  <li><p><strong>Svislá (nebo hodnotová) osa u sloupců musí začínat na nule.</strong> Pokud sloupec pro 42 000 Kč a 45 000 Kč začíná na ose od 40 000 Kč, druhý sloupec vypadá víc než dvakrát vyšší, i když je rozdíl jen 7 %. U čárového grafu osa na nule začínat nemusí, ale musí to být jasně vidět.</p></li>
  <li><p><strong>Jednotky a měřítko.</strong> V nadpisu nebo na ose musí být jasně napsáno, jestli jde o Kč, tisíce Kč, procenta nebo počet obyvatel.</p></li>
  <li><p><strong>Čitelné české popisky bez překrývání.</strong> Žádné oříznuté nápisy, žádná anglická slova typu „Year“ nebo „Value“ a bez zbytečné legendy, když jde hodnota napsat přímo ke sloupci nebo křivce.</p></li>
  <li><p><strong>Pořadí.</strong> Sloupce při srovnání kategorií seřaďte od největšího po nejmenší (ne podle abecedy), vývoj v čase vždy zleva doprava od nejstaršího po nejnovější.</p></li>
  <li><p><strong>Zdroj a období dat.</strong> Pod grafem musí stát, odkud čísla jsou a jakého období se týkají – u našich cvičných dat povinně <strong>Zdroj: ČSÚ</strong>.</p></li>
</ol>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Nahrajte</strong> do chatu své dva připravené soubory: <em>inflace-2020-2025-ciste.xlsx</em> (z lekce 3) a <em>mzdy-odvetvi-2020-2025-dlouhe.xlsx</em> (z lekce 6).</p></li>
  <li><p><strong>Nechte AI vytvořit první graf (čárový graf inflace):</strong></p></li>
</ol>

<p><strong>Ze souboru inflace-2020-2025-ciste.xlsx vytvoř přehledný čárový graf meziroční inflace (v %) v letech 2020 až 2025. Zobraz celkový úhrn silnější tmavou čarou a k tomu skupinu Potraviny a nealkoholické nápoje a skupinu Bydlení, voda, energie, paliva jemnějšími barvami.<br>
Pravidla pro graf:<br>
- Všechny popisky v češtině s bezchybnou diakritikou, bez překrývání.<br>
- Výstižný nadpis, který shrne hlavní trend, a podnadpis s obdobím a jednotkou (meziroční změna v %).<br>
- Přidej jemnou vodorovnou linku na hodnotě 0 %.<br>
- Do patičky grafu napiš: „Zdroj: ČSÚ (Indexy spotřebitelských cen, 2020–2025)“.<br>
- Ulož graf ke stažení jako obrazový soubor graf-inflace-2020-2025.png ve vysokém rozlišení a zároveň vypiš 3 klíčová čísla z grafu (vrchol, poslední měsíc a hodnotu na začátku roku 2020), ať je můžu ověřit v tabulce.</strong></p>

<ol>
  <li><p><strong>Nechte AI vytvořit druhý graf (vodorovný sloupcový graf mezd):</strong></p></li>
</ol>

<p><strong>Ze souboru mzdy-odvetvi-2020-2025-dlouhe.xlsx vytvoř vodorovný sloupcový graf průměrné hrubé měsíční mzdy v roce 2025 (nebo v posledním dostupném roce v tabulce) pro 8 vybraných odvětví včetně celkového průměru ČR. Seřaď sloupce od nejvyšší mzdy po nejnižší.<br>
Pravidla pro graf:<br>
- Hodnotová osa musí začínat přesně na 0 Kč.<br>
- Na konec každého pruhu napiš přesnou hodnotu v Kč (s mezerou jako oddělovačem tisíců) a barevně zvýrazni celkový průměr ČR.<br>
- Do patičky napiš: „Zdroj: ČSÚ (Průměrná hrubá měsíční mzda podle odvětví, 2025 předběžné údaje)“.<br>
- Ulož graf ke stažení jako graf-mzdy-odvetvi.png a vypiš použité hodnoty do krátké tabulky pod graf.</strong></p>

<ol>
  <li><p><strong>Oba grafy stáhněte</strong> a projděte je podle pěti pravidel výše. Pokud se někde kryjí popisky, chybí diakritika nebo osa nezačíná na nule, rovnou AI napište konkrétní opravu (například: <em>Zvětši levý okraj pro názvy odvětví a začni osu X na nule.</em>). Ověřte také vypsaná čísla proti svým tabulkám.</p></li>
</ol>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> do měsíčního reportu pro vedení dejte vždy krátký výstižný nadpis grafu („Náklady na energie klesly meziročně o 14 %“ místo obecného „Graf 2 – Energie“).</p></li>
  <li><p><strong>Učitelé:</strong> cvičný graf z dat ČSÚ nebo ze sady <a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/rozpocet-praha.zip">Rozpočet Prahy</a> skvěle poslouží v hodině občanské výchovy nebo matematiky – zkuste nechat AI udělat jeden poctivý a jeden záměrně zkreslený graf s uříznutou osou a nechat žáky najít rozdíl.</p></li>
  <li><p><strong>Živnostníci:</strong> dva jednoduché grafy (vývoj tržeb po měsících a podíl hlavních služeb) vám za minutu ukážou víc než pět stránek faktur.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Máte stažené oba grafy (<em>graf-inflace-2020-2025.png</em> a <em>graf-mzdy-odvetvi.png</em>) v čisté češtině bez překrývajících se textů?</p></li>
  <li><p>Začíná hodnotová osa u sloupcového grafu mezd na nule a jsou pruhy seřazené podle velikosti?</p></li>
  <li><p>Je na obou grafech uvedená jednotka, období a povinné <strong>Zdroj: ČSÚ</strong>?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Pro vývoj v čase volte čárový graf, pro srovnání kategorií vodorovný sloupcový graf seřazený podle velikosti.</p></li>
  <li><p>Sloupcový graf s osou nezačínající na nule klame oči – vždy to zkontrolujte.</p></li>
  <li><p>Každý graf má mít výstižný nadpis, jednotky, období a uvedený zdroj dat.</p></li>
</ul>

<p>Zítra se podíváme na to, jak od AI dostat tabulku, ve které zůstanou funkční vzorce – takže když v Excelu změníte jedno číslo, zbytek se přepočítá sám.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f7-q1",
  "question": "AI vám vygenerovala sloupcový graf průměrných mezd v pěti odvětvích (od 41 000 Kč do 48 000 Kč), ale svislá osa začíná na 40 000 Kč. Co je na tom špatně?",
  "options": [
    { "id": "a", "text": "Osa od 40 000 Kč je v pořádku, ale čtenář by neměl vidět hodnoty v Kč napsané přímo u pruhů." },
    { "id": "b", "text": "Mzdy v pěti odvětvích nelze porovnávat sloupci – pro srovnání kategorií patří jen čárový graf." },
    { "id": "c", "text": "Oříznutá osa opticky zveličí malý rozdíl mezi pruhy – hodnotová osa sloupců má začínat na nule." }
  ],
  "correct_option_id": "c",
  "explanation": "U sloupcového grafu čtenář porovnává délku sloupců. Když osa začíná na 40 000 Kč místo na nule, sloupec 48 000 Kč vypadá osmkrát větší než 41 000 Kč, i když je rozdíl jen asi 17 %."
}
```
