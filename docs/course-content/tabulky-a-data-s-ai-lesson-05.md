# Tabulky a data s AI - Lekce 5

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 5
- Název: Spojení dvou tabulek podle společného klíče
- Předmět e-mailu: Lekce 5: Jak s AI spojit dvě tabulky bez ztracených řádků
- Preheader: Zapomeňte na vzorec SVYHLEDAT. Stačí správný klíč a rychlá kontrola nespárovaných řádků.
- Délka čtení: 7 minut
- Ověření faktů: Pracuje se soubory obyvatele-obci-2024-ciste.xlsx a obyvatele-obci-2025-ciste.xlsx (Zdroj: ČSÚ, CC BY 4.0) a zmiňuje i sadu rozpocet-praha.zip (CC0).

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Spojování dvou tabulek patří k věcem, které v Excelu nejvíc bolí: vzorce typu SVYHLEDAT nebo XLOOKUP, ztracené řádky, chyby #N/A a dlouhé hledání, proč něco nesedí. Přitom v praxi tabulky spojujeme pořád – loňský a letošní rok, seznam objednávek s ceníkem nebo seznam škol s jejich výsledky.</p>

<p>Dnes spojíte své čisté tabulky obyvatel za roky 2024 a 2025 do jediné tabulky. Ukážeme si, co je to společný klíč, proč se tabulky obcí nesmějí spojovat podle názvu a jak za třicet vteřin zkontrolujete, že se při spojování žádný řádek neztratil ani nezdvojil.</p>

<h3><strong>1. Společný klíč: proč nestačí název obce</strong></h3>

<p>Aby AI mohla k řádku z tabulky 2024 správně přiřadit odpovídající řádek z tabulky 2025, potřebuje sloupec, který jednoznačně určuje každou položku. Říká se mu <strong>společný klíč</strong> (neboli identifikátor).</p>

<p>Možná vás napadne spojit tabulky podle sloupce s názvem obce. To je ale v Česku spolehlivá past: obcí se jménem <em>Nová Ves</em>, <em>Lhota</em> nebo <em>Petrovice</em> jsou desítky. Kdybyste tabulky spojili podle názvu, AI by mohla každou Novou Ves z roku 2024 nakombinovat se všemi Novými Vsemi z roku 2025 – a rázem byste měli stovky nesmyslných zdvojených řádků a nafouknutý součet obyvatel.</p>

<p>Správným klíčem v datech ČSÚ je <strong>kód obce</strong> – jedinečné šestimístné číslo, které má každá obec jen jedno. Pozor na jednu častou technickou past: v originálním souboru 2024 je kód obce uložený jako text (<em>'554782'</em>), zatímco v souboru 2025 jako číslo (<em>554782</em>). Před spojením musí mít oba stejný datový typ – nejlépe text, jinak se řádky nespárují. Stejný princip platí všude v práci: v účetnictví spojujete podle IČO nebo čísla faktury, ve skladu podle kódu zboží, u škol podle REDIZO – nikdy jen podle názvu, který se může opakovat nebo mít jinou mezeru.</p>

<h3><strong>2. Tři kontroly po každém spojení tabulek</strong></h3>

<p>Při každém spojení dvou tabulek si nechte od AI vypsat tři kontrolní čísla:</p>

<ul>
  <li><p><strong>Počet řádků před a po spojení.</strong> Pokud měla tabulka 2024 přesně 6 258 obcí a tabulka 2025 také 6 258 obcí, spojená tabulka má mít 6 258 řádků. Pokud jich má najednou 6 800, klíč nebyl jedinečný a řádky se zdvojily.</p></li>
  <li><p><strong>Seznam nespárovaných řádků.</strong> Obce, které jsou jen v jednom roce a v druhém chybí (třeba se obec sloučila, změnila kód nebo byla zapsaná jinak). AI je nesmí tiše smazat – má vám je ukázat.</p></li>
  <li><p><strong>Kontrolní součty za oba roky.</strong> Součet obyvatel za rok 2024 ve spojené tabulce se musí rovnat součtu v původní tabulce 2024. Totéž pro rok 2025.</p></li>
</ul>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Otevřete nový chat</strong> v Claude nebo ChatGPT a nahrajte oba čisté soubory: <em>obyvatele-obci-2024-ciste.xlsx</em> a <em>obyvatele-obci-2025-ciste.xlsx</em> (Zdroj: ČSÚ).</p></li>
  <li><p><strong>Zadejte tohle zadání pro spojení:</strong></p></li>
</ol>

<p><strong>Spoj obě nahrané tabulky obyvatel obcí ČR (2024 a 2025, Zdroj: ČSÚ) do jediné tabulky podle společného klíče – kódu obce. Postupuj přesně takto:<br>
1. Nejdřív sjednoť datový typ kódu obce na text v obou tabulkách (v originále 2024 je jako text, v 2025 jako číslo) a ověř, že je v obou tabulkách jedinečný (žádné duplicity).<br>
2. Proveď úplné spojení (outer join), aby se žádná obec tiše neztratila.<br>
3. Sloupce přehledně pojmenuj s rokem (například obyvatele_2024, obyvatele_2025, prumerny_vek_2024, prumerny_vek_2025) a dopočítej dva nové sloupce: zmena_absolutni (2025 minus 2024) a zmena_procenta (zaokrouhleno na 2 desetinná místa).<br>
4. Napiš mi kontrolní hlášení: kolik řádků bylo v každé vstupní tabulce, kolik řádků má spojená tabulka, jestli existují nějaké nespárované obce (vypiš je všechny) a jestli součty obyvatel za rok 2024 a 2025 přesně sedí na původní soubory.<br>
5. Připrav výsledek ke stažení jako obyvatele-obci-2024-2025.xlsx a najdi v něm řádek pro obec [vaše obec].</strong></p>

<ol>
  <li><p><strong>Zkontrolujte hlášení</strong> o nespárovaných obcích a kontrolních součtech. Pokud se název některé obce mezi lety změnil (například doplnění diakritiky nebo přejmenování), díky spojení přes kód obce se spárovala bez chyby.</p></li>
  <li><p><strong>Stáhněte si</strong> <em>obyvatele-obci-2024-2025.xlsx</em> do své složky <em>Tabulky s AI</em>. Otevřete ho a podívejte se na svou obec – sedí změna s tím, co jste si včera ověřili na kalkulačce?</p></li>
</ol>

<p><strong>Volitelný bonus:</strong> podobné spojení si můžete vyzkoušet i na sadě <a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/rozpocet-praha.zip">Rozpočet Prahy (ZIP)</a> – ale pozor, soubory <em>rozpocet-praha-mhmp-2024.csv</em> a <em>rozpocet-praha-mhmp-2025.csv</em> nikdy nespojujte řádek po řádku podle <em>nazev_oblast</em>, jinak by vznikl kartézský součin přes 200 tisíc řádků. Nejprve v každém roce zvlášť vyfiltrujte jen výdaje (položky <em>5xxx–6xxx</em>), sečtěte je podle kódu <em>oblast</em> a teprve tyhle agregované součty spojte podle kódu <em>oblast</em>.</p>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> spojení seznamu faktur se seznamem úhrad z banky podle variabilního symbolu – díky požadavku na „úplné spojení a výpis nespárovaných řádků“ okamžitě uvidíte neuhrazené faktury i platby bez faktury.</p></li>
  <li><p><strong>Učitelé:</strong> sloučení výsledků dvou pololetí nebo vstupního a výstupního testu podle anonymního kódu žáka (místo jmen, která se mohou plést nebo mít překlep).</p></li>
  <li><p><strong>Živnostníci:</strong> propojení exportu objednávek z e-shopu s ceníkem nákupních cen podle kódu produktu (SKU) pro rychlý výpočet marže každé položky.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Spojila AI obě tabulky podle kódu obce, nikoli podle názvu obce?</p></li>
  <li><p>Ověřili jste v kontrolním hlášení počet řádků, nespárované obce a kontrolní součty za oba roky?</p></li>
  <li><p>Máte uložený soubor <em>obyvatele-obci-2024-2025.xlsx</em> ve své pracovní složce?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Tabulky spojujte vždy podle jednoznačného klíče (kód obce, IČO, číslo faktury, SKU), nikdy jen podle názvu.</p></li>
  <li><p>Chtějte úplné spojení a seznam nespárovaných řádků, aby se nic neztratilo potichu.</p></li>
  <li><p>Po každém spojení zkontrolujte tři věci: počet řádků, nespárované položky a kontrolní součty před a po.</p></li>
</ul>

<p>Zítra se pustíme do tabulky mezd podle odvětví a ukážeme si, jak širokou tabulku plnou sloupců otočit do tvaru, ze kterého jde jedním krokem udělat srozumitelný graf.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f5-q1",
  "question": "Proč je chyba spojovat dvě tabulky obcí podle sloupce s názvem obce místo podle kódu obce?",
  "options": [
    { "id": "a", "text": "Více obcí sdílí stejný název (třeba Lhota či Nová Ves), takže by se řádky pomíchaly a zdvojily." },
    { "id": "b", "text": "Názvy obcí obsahují českou diakritiku a mezery, které tabulkový kód při spojování neumí porovnávat." },
    { "id": "c", "text": "Spojení podle textového sloupce je výrazně pomalejší a u více než pěti tisíc řádků vynechává obce." }
  ],
  "correct_option_id": "a",
  "explanation": "Společný klíč musí být jedinečný. Názvy obcí se v ČR opakují, takže spojení podle názvu vytvoří duplicity a zkreslí součty. Kód obce je jednoznačný."
}
```
