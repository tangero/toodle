# Tabulky a data s AI - Lekce 3

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 3
- Název: České CSV: středník, čárka, kódování, desetinná čárka
- Předmět e-mailu: Lekce 3: Proč se české CSV v Excelu rozbije a jak ho opravit s AI
- Preheader: Všechno v jednom sloupci a rozházené háčky? Za chvíli budete mít inflaci čistě v tabulce.
- Délka čtení: 7 minut
- Ověření faktů: Vlastnosti souborů inflace-isc-csu.csv (téměř 3 MB, UTF-8, oddělovač čárka, desetinná tečka, dlouhý formát s kódy ucel_kod a casz_kod, Zdroj: ČSÚ, CC BY 4.0) a rozpocet-praha-mhmp-2025.csv (UTF-8, oddělovač středník, prázdný sloupec na konci řádku, částky v tis. Kč, CC0) ověřeny přímo na souborech ze dne 12. 11. 2026. Ověřit před publikací: zda oba nástroje (ChatGPT i Claude) spolehlivě načtou celý soubor inflace-isc-csu.csv (2,96 MB) bez časového limitu; případně připravit menší výřez a uvést to v ZDROJE.txt.

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Otevřeli jste někdy soubor CSV v českém Excelu a všechno se vám nacpalo do jediného sloupce A? Nebo se místo „Školství“ objevilo „Å kolstvÃ­“ a z čísla 103.7 se stalo datum? Není to rozbitý soubor. Je to jen střet dvou světů – anglického a českého formátu tabulek.</p>

<p>Dnes si na dvou skutečných souborech vyzkoušíte, jak tyhle záludnosti poznat a jak nechat AI převést libovolné CSV do čistého souboru XLSX, který v českém Excelu otevřete bez jediné chyby. Zároveň si připravíte data o inflaci pro náš miniprojekt <strong>Moje obec v číslech</strong>.</p>

<h3><strong>1. Čtyři nejčastější pasti v českém CSV</strong></h3>

<p>CSV je obyčejný textový soubor, ve kterém jsou sloupce oddělené jedním znakem. Problém nastává na čtyřech místech:</p>

<ul>
  <li><p><strong>Oddělovač sloupců (čárka vs. středník).</strong> Ve světě odděluje sloupce čárka. V českém Excelu ale čárka slouží jako desetinná čárka, takže český Excel po dvojkliku čeká jako oddělovač sloupců <strong>středník</strong>. Soubor <em>inflace-isc-csu.csv</em> (Zdroj: ČSÚ) používá čárku – po dvojkliku v českém Excelu proto spadne všechno do jednoho sloupce.</p></li>
  <li><p><strong>Desetinná tečka vs. desetinná čárka.</strong> Hodnota <em>103.7</em> v anglickém zápisu se v českém Excelu někdy nečte jako číslo, nebo se u kratších čísel (třeba <em>3.10</em>) rovnou přemění na datum 3. října.</p></li>
  <li><p><strong>Kódování znaků (UTF-8 vs. Windows-1250).</strong> Starší české účetní programy a banky exportují v kódování Windows-1250, moderní otevřená data v UTF-8. Když se kódování splete, rozpadnou se háčky a čárky.</p></li>
  <li><p><strong>Prázdný sloupec na konci řádku.</strong> Třeba v souborech z cvičné sady <a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/rozpocet-praha.zip">Stáhnout cvičnou sadu Rozpočet Prahy (ZIP, 2,3 MB)</a> je na konci každého řádku středník navíc, takže vznikne prázdný poslední sloupec beze jména.</p></li>
</ul>

<h3><strong>2. Druhá past v datech o inflaci: dlouhý formát a typy indexů</strong></h3>

<p>Soubor <em>inflace-isc-csu.csv</em> (Zdroj: ČSÚ) má skoro 3 MB a kromě čárky jako oddělovače skrývá ještě jednu důležitou věc: <strong>v jedné tabulce je namíchaných několik různých typů indexu inflace</strong> (například meziroční inflace za jeden měsíc, průměr za posledních 12 měsíců nebo srovnání proti předchozímu měsíci). O jaký typ jde, určují sloupce <em>casz_kod</em> a <em>casz_txt</em>.</p>

<p>Kdybyste bez filtrování udělali průměr za rok 2025, smíchali byste hrušky s jablky – různé výpočty inflace dohromady. Proto vždycky nejdřív necháme AI vypsat jedinečné hodnoty v kódových sloupcích.</p>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Nahrajte</strong> do nového chatu v Claude nebo ChatGPT soubor <em>inflace-isc-csu.csv</em> ze složky <em>statistiky</em> (Zdroj: ČSÚ).</p></li>
  <li><p><strong>Nejdřív nechte AI soubor prozkoumat:</strong></p></li>
</ol>

<p><strong>Nahrál jsem soubor inflace-isc-csu.csv (Zdroj: ČSÚ). Zjisti pomocí kódu: jaké má kódování, jaký oddělovač sloupců a jaký desetinný oddělovač používá, kolik má řádků a jaké jsou názvy sloupců. Vypiš mi také všechny jedinečné hodnoty ve sloupcích casz_kod a casz_txt a přehled hlavních skupin výdajů (ucel_kod a ucel_txt).</strong></p>

<ol>
  <li><p><strong>Podívejte se na přehled typů indexu a kódů skupin.</strong> Najdete mezi nimi meziroční srovnání proti stejnému období předchozího roku (<em>stejné období předchozího roku</em>, kód <em>C</em>) a roční klouzavý průměr (<em>stejných 12 měsíců předchozího roku</em>, kód <em>K</em>). Skupiny výdajů vždy filtrujte podle kódu <em>ucel_kod</em>, ne podle textového názvu v <em>ucel_txt</em> – v názvu „Potraviny a nealkoholické nápoje“ je totiž nezlomitelná mezera, takže textový filtr snadno nic nenajde. Celkový úhrn poznáte podle prázdného sloupce <em>ucel_kod</em>.</p></li>
  <li><p><strong>Nechte AI připravit čistý výřez inflace do XLSX</strong> pro náš miniprojekt:</p></li>
</ol>

<p><strong>Ze souboru inflace-isc-csu.csv vyfiltruj jen řádky pro meziroční srovnání (casz_kod = C, tedy stejné období předchozího roku) pro roky 2020 až 2025. Filtruj podle kódu ucel_kod (ne podle textu v ucel_txt): vyber celkový úhrn (řádky s prázdným ucel_kod) a 3 hlavní skupiny – 01 (Potraviny a nealkoholické nápoje), 04 (Bydlení, voda, energie, paliva) a 07 (Doprava). Přepočítej index na procentní meziroční změnu (hodnota minus 100, zaokrouhleno na 1 desetinné místo). Zkontroluj, že pro každý měsíc a vybranou skupinu existuje právě jedna hodnota, a vypiš mi případné chybějící měsíce. Výsledek ulož ke stažení jako inflace-2020-2025-ciste.xlsx s řádnými číselnými hodnotami.</strong></p>

<ol>
  <li><p><strong>Stáhněte si</strong> <em>inflace-2020-2025-ciste.xlsx</em>, otevřete ho v Excelu nebo Google Tabulkách a ověřte, že jsou sloupce správně oddělené, česká diakritika v pořádku a čísla zarovnaná vpravo jako skutečná čísla (ne jako text nebo datum).</p></li>
</ol>

<p><strong>Volitelný bonus:</strong> pokud si chcete vyzkoušet i druhou sadu, stáhněte si <a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/rozpocet-praha.zip">Rozpočet Prahy (ZIP)</a>, nahrajte <em>rozpocet-praha-mhmp-2025.csv</em> a nechte AI odhalit oddělovač středník, prázdný poslední sloupec a to, že částky jsou v tisících korun.</p>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> když vám přijde CSV z cizího systému (třeba z Google Analytics, CRM nebo e-shopu) a Excel ho rozbije do jednoho sloupce, nemusíte lovit průvodce importem – AI ho za deset vteřin převede do čistého XLSX se správným kódováním.</p></li>
  <li><p><strong>Učitelé:</strong> exporty z online kvízů (Kahoot, Google Formuláře, Forms) často mívají anglickou desetinnou tečku a UTF-8 bez značky pro Excel. Převod přes AI ušetří ruční přepisování teček na čárky.</p></li>
  <li><p><strong>Živnostníci:</strong> výpisy z platebních bran (Stripe, GoPay, Shoptet) mívají jiné oddělovače než české účetnictví. Jedno uložené zadání pro převod CSV do XLSX vám bude sloužit každý měsíc.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Máte uložený soubor <em>inflace-2020-2025-ciste.xlsx</em> a po otevření v tabulkovém programu sedí sloupce i české znaky?</p></li>
  <li><p>Vyfiltrovala AI pouze jeden typ indexu (<em>casz_kod = C</em>) a ověřila, že se měsíce neduplikují?</p></li>
  <li><p>Jsou čísla v tabulce skutečná čísla, ne text ani nechtěná data?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Rozbité CSV v českém Excelu bývá způsobené čtyřmi věcmi: čárkou místo středníku, desetinnou tečkou, jiným kódováním znaků nebo prázdným sloupcem na konci.</p></li>
  <li><p>U dlouhých statistických tabulek vždy nejdřív vypište jedinečné hodnoty v kódových sloupcích, abyste nesmíchali různé typy ukazatelů.</p></li>
  <li><p>Převod CSV na čistý XLSX přes AI vyřeší kódování i desetinné oddělovače najednou.</p></li>
</ul>

<p>Zítra se vrátíme k vašim čistým tabulkám obyvatel a položíme datům první skutečné otázky: filtry, žebříčky a výpočet změny vaší obce v čase.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f3-q1",
  "question": "Otevřeli jste soubor CSV z ČSÚ dvojklikem v českém Excelu a všechny sloupce se slily do jediného sloupce A. Co je nejčastější příčinou?",
  "options": [
    { "id": "a", "text": "Soubor používá kódování Windows-1250 místo UTF-8, takže český Excel nerozpozná konce jednotlivých řádků." },
    { "id": "b", "text": "Soubor odděluje sloupce čárkou, zatímco český Excel po dvojkliku čeká jako oddělovač sloupců středník." },
    { "id": "c", "text": "Tabulka má desetinné tečky místo čárek, a Excel proto automaticky sloučí všechny číselné sloupce do jednoho." }
  ],
  "correct_option_id": "b",
  "explanation": "Mezinárodní CSV používají čárku jako oddělovač sloupců, ale český Excel používá čárku pro desetinná místa a sloupce čeká oddělené středníkem. Stačí soubor správně načíst (nebo převést přes AI do XLSX)."
}
```
