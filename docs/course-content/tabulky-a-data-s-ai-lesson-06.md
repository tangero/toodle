# Tabulky a data s AI - Lekce 6

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 6
- Název: Široká a dlouhá tabulka: otočení mezd podle odvětví
- Předmět e-mailu: Lekce 6: Jak otočit širokou tabulku mezd, aby z ní šel graf
- Preheader: Desítky sloupců s roky a čtvrtletími v jednom řádku? Ukážeme si, jak je s AI elegantně otočit.
- Délka čtení: 7 minut
- Ověření faktů: Pracuje se souborem mzdy-podle-odvetvi-csu.xlsx ze sady statistiky.zip (Průměrná hrubá měsíční mzda podle odvětví, čtvrtletně 2000–2025, Zdroj: ČSÚ, CC BY 4.0). Struktura velmi široké tabulky ověřena v cvicne-soubory.md ze dne 12. 11. 2026.

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Otevřete si někdy tabulku, ve které musíte posouvat obrazovku půl minuty doprava, protože každý rok nebo každé čtvrtletí má vlastní sloupec? Přesně tak vypadá soubor <em>mzdy-podle-odvetvi-csu.xlsx</em> (Zdroj: ČSÚ) z naší cvičné sady. Pro rychlé přečtení jednoho čísla očima je taková tabulka docela čitelná, ale jakmile z ní chcete filtrovat poslední roky, počítat roční průměry nebo nakreslit graf vývoje mezd, začne vás trápit.</p>

<p>Dnes se naučíte rozdíl mezi širokou a dlouhou tabulkou a necháte AI tabulku mezd podle odvětví otočit tak, aby byla připravená na zítřejší grafy pro váš přehled <strong>Moje obec v číslech</strong>.</p>

<h3><strong>1. Široká versus dlouhá tabulka</strong></h3>

<p>Stejná data se dají zapsat dvěma způsoby:</p>

<ul>
  <li><p><strong>Široká tabulka:</strong> na řádcích jsou odvětví (třeba Vzdělávání, Zdravotnictví, Informační činnosti) a doprava se táhnou desítky sloupců pro jednotlivá čtvrtletí a roky (2000 Q1, 2000 Q2 … až 2025 Q4). Dobře se čte na papíře, špatně se v ní filtruje a srovnává.</p></li>
  <li><p><strong>Dlouhá (datová) tabulka:</strong> má jen pár pevných sloupců – například <em>odvetvi</em>, <em>rok</em>, <em>ctvrtleti</em> a <em>mzda_kc</em>. Každé měření má svůj vlastní řádek. Přesně takový tvar potřebují kontingenční tabulky, grafy i další výpočty.</p></li>
</ul>

<p>V angličtině se otočení ze širokého tvaru na dlouhý říká <em>unpivot</em> nebo <em>melt</em>. Nemusíte si ta slova pamatovat – stačí AI česky popsat, jaké sloupce má výsledek mít.</p>

<h3><strong>2. Na co si dát pozor při otočení tabulky mezd</strong></h3>

<p>Když otočíte tabulku s 20 odvětvími a 25 lety, snadno z ní vzniknou stovky nebo tisíce řádků. Jak poznáte, že AI tabulku otočila správně a neposunula hlavičku o jeden sloupec vedle?</p>

<ul>
  <li><p><strong>Kontrola počtu hodnot:</strong> pokud máte v originálu 19 odvětví a 6 let, roční přehled musí mít 19 krát 6 = 114 řádků (případně méně jen tehdy, když AI nahlásí prázdné buňky).</p></li>
  <li><p><strong>Namátková kontrola tří čísel:</strong> vezměte tři konkrétní hodnoty z původní široké tabulky – třeba celkovou průměrnou mzdu v prvním a posledním sledovaném roce a mzdu v jednom vybraném odvětví – a ověřte, že v otočené tabulce sedí přesně na korunu.</p></li>
  <li><p><strong>Pozor na čtvrtletí versus celý rok:</strong> v tabulce ČSÚ jsou čtvrtletní údaje (případně roční souhrny). Než cokoli zprůměrujete, nechte AI zkontrolovat, jestli v souboru už není rovnou sloupec za celý rok, nebo jestli jde o čtvrtletní data (a upozorněte ji, ať nemíchá čtvrtletí s ročními sloupci do jednoho průměru).</p></li>
</ul>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Otevřete nový chat</strong> v Claude nebo ChatGPT a nahrajte soubor <em>mzdy-podle-odvetvi-csu.xlsx</em> ze složky <em>statistiky</em> (Zdroj: ČSÚ).</p></li>
  <li><p><strong>Nejdřív nechte AI tabulku prozkoumat:</strong></p></li>
</ol>

<p><strong>Nahrál jsem soubor mzdy-podle-odvetvi-csu.xlsx (Zdroj: ČSÚ). Prohlédni všechny listy, strukturu hlaviček a poznámky v souboru. Napiš mi, jaké listy obsahuje, jak jsou zapsané roky a čtvrtletí, jestli jsou v tabulce vedle čtvrtletí i roční údaje, a vypiš seznam odvětví.</strong></p>

<ol>
  <li><p><strong>Teď nechte AI tabulku otočit do dlouhého formátu</strong> a připravit přehled pro roky 2020 až 2025:</p></li>
</ol>

<p><strong>Otoč tabulku průměrných hrubých měsíčních mezd podle odvětví ze širokého tvaru do dlouhého formátu. Chci výsledek pro roky 2020 až 2025 s jasnými sloupci: odvetvi, rok, obdobi (čtvrtletí nebo celý rok podle toho, co je v datech) a prumerna_mzda_kc (jako číslo). Nemíchej čtvrtletní a roční sloupce dohromady – buď použij jen roční sloupce (pokud v souboru jsou), nebo ze čtyř čtvrtletí spočítej orientační průměr a jasně to uveď v poznámce.<br>
Zkontroluj otočení tak, že vypíšeš 3 kontrolní hodnoty z původního listu (včetně souřadnice buňky, třeba B10) a vedle nich odpovídající řádek z nové tabulky.<br>
Výsledek připrav ke stažení jako mzdy-odvetvi-2020-2025-dlouhe.xlsx.</strong></p>

<ol>
  <li><p><strong>Ověřte tři kontrolní hodnoty</strong> přímo v původním souboru <em>mzdy-podle-odvetvi-csu.xlsx</em>. Sedí čísla i názvy odvětví přesně na korunu?</p></li>
  <li><p><strong>Stáhněte si</strong> <em>mzdy-odvetvi-2020-2025-dlouhe.xlsx</em> do své pracovní složky – zítra z něj jedním krokem uděláte přehledný graf. Všimněte si, které odvětví je nejblíž vaší práci nebo vaší obci.</p></li>
</ol>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> měsíční rozpočty a plány mívají dvanáct sloupců (Leden až Prosinec) a k tomu třináctý sloupec Celkem. Když tabulku otočíte do tří sloupců (položka, měsíc, částka) bez sloupce Celkem, můžete ji snadno spojovat mezi lety a kreslit trendy.</p></li>
  <li><p><strong>Učitelé:</strong> přehledy bodů z deseti písemek v jednotlivých sloupcích otočíte na tabulku (kód žáka, datum písemky, body) a během vteřiny vidíte vývoj třídy v čase.</p></li>
  <li><p><strong>Živnostníci:</strong> ceníky nebo měsíční tržby po produktech roztažené do sloupců po měsících po otočení okamžitě ukážou sezónnost bez ručního přepisování buněk.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Máte uložený soubor <em>mzdy-odvetvi-2020-2025-dlouhe.xlsx</em> v dlouhém formátu (jeden řádek = jedno odvětví a jedno období)?</p></li>
  <li><p>Nesmíchala AI dohromady čtvrtletní hodnoty s ročními souhrny?</p></li>
  <li><p>Ověřili jste aspoň tři konkrétní čísla proti původnímu souboru ČSÚ?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Široká tabulka (roky a měsíce ve sloupcích) je pro oči; dlouhá tabulka (jeden sloupec pro období, jeden pro hodnotu) je pro filtry, souhrny a grafy.</p></li>
  <li><p>Při otočení vždy hlídejte, aby se nesmíchaly dílčí období (čtvrtletí, měsíce) se souhrnnými sloupci (Celkem, celý rok).</p></li>
  <li><p>Správnost otočení nejrychleji ověříte namátkovou kontrolou tří konkrétních buněk proti originálu.</p></li>
</ul>

<p>Zítra z vašich čistých dat vytvoříme dva grafy, které nelžou – podíváme se na výběr typu grafu, správné osy, popisky a povinné uvedení zdroje.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f6-q1",
  "question": "Máte tabulku, kde na řádcích jsou oddělení a ve sloupcích Leden až Prosinec plus poslední sloupec Celkem. Chcete ji otočit do dlouhého formátu pro graf měsíčního vývoje. Co musíte hlídat?",
  "options": [
    { "id": "a", "text": "Sloupec Celkem před otočením vyřadit, aby se v grafu nemíchal s jednotlivými měsíci a nezdvojil součet." },
    { "id": "b", "text": "Sloupec Celkem nechat mezi měsíci, aby graf ukazoval i celoroční součet jako třináctý měsíc." },
    { "id": "c", "text": "Všechny měsíční částky převést na text, aby se lépe řadily podle abecedy." }
  ],
  "correct_option_id": "a",
  "explanation": "Souhrnný sloupec Celkem nesmí po otočení skončit vedle jednotlivých měsíců – jinak zkreslí součty i měřítko grafu."
}
```
