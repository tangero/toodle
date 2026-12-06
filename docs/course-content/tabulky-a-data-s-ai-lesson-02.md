# Tabulky a data s AI - Lekce 2

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 2
- Název: Úklid tabulky: vícenásobné hlavičky, řádky krajů a okresů, mezisoučty
- Předmět e-mailu: Lekce 2: Jak nechat AI uklidit špinavou tabulku
- Preheader: Tři řádky nadpisů a kraje zamíchané mezi obce. Za pět minut z toho bude čistý XLSX.
- Délka čtení: 7 minut
- Ověření faktů: Struktura souboru obyvatele-obci-2025.xlsx (třířádková česko-anglická hlavička, řádky krajů a okresů mezi obcemi) ověřena v cvicne-soubory.md a ZDROJE.txt ze dne 12. 11. 2026. Data: Zdroj: ČSÚ (CC BY 4.0).

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Včera jste si prohlédli soubor <em>obyvatele-obci-2025.xlsx</em> (Zdroj: ČSÚ) a našli v něm svou obec. Možná jste si hned všimli, proč se takové tabulky špatně filtrují i v Excelu: nahoře jsou tři řádky popisků v češtině i angličtině, část buněk je sloučená a mezi obcemi jsou vložené souhrnné řádky pro kraje a okresy.</p>

<p>Takových „lidských“ tabulek dostáváte v práci většinu. Jsou udělané pro oči a pro tisk, ne pro výpočty. Dnes necháte AI takovou tabulku uklidit do podoby, ze které už půjde počítat, filtrovat i kreslit grafy bez jediné skryté pasti.</p>

<h3><strong>1. Jak vypadá čistá datová tabulka</strong></h3>

<p>Dobře uklizená tabulka splňuje čtyři jednoduchá pravidla:</p>

<ul>
  <li><p><strong>Přesně jeden řádek hlavičky</strong> na samém začátku, s jasnými a jedinečnými názvy sloupců (například <em>kod_obce</em>, <em>nazev_obce</em>, <em>obyvatele_celkem</em>).</p></li>
  <li><p><strong>Žádné sloučené buňky</strong> ani prázdné okrasné řádky mezi hlavičkou a daty.</p></li>
  <li><p><strong>Jeden typ věci na každém řádku.</strong> Pokud tabulka obsahuje obce, nemají se v ní míchat řádky za celé kraje, okresy nebo řádek „Česká republika celkem“.</p></li>
  <li><p><strong>Čísla jsou uložená jako čísla,</strong> ne jako text s mezerami, a poznámky pod čarou jsou pryč ze spodku tabulky (patří do samostatného listu nebo do poznámek).</p></li>
</ul>

<p>Když tyhle čtyři věci neodstraníte hned na začátku, projeví se v nejhorší chvíli: sečtete počet obyvatel a vyjde vám místo necelých jedenácti milionů třeba třicet milionů, protože se sečetla celá republika, kraje, okresy i obce najednou.</p>

<h3><strong>2. Proč AI nesmíte říct jen „ukliď tu tabulku“</strong></h3>

<p>Obecné zadání typu „vyčisti soubor“ je riskantní. AI může omylem smazat i obce, které mají v názvu slovo „kraj“ nebo neobvyklý kód, případně potichu zahodit sloupec, o kterém si myslí, že není důležitý.</p>

<p>Bezpečný postup má vždycky tři části: <strong>1) pojmenovat, co má zmizet a podle jakého pravidla, 2) vyžádat si souhrn odstraněných řádků, 3) zkontrolovat kontrolní součet.</strong> U obyvatel Česka máme skvělou pojistku – víme, že počet obcí v ČR je zhruba 6 250 a celkový počet obyvatel se pohybuje kolem 10,9 milionu. Pokud vám po úklidu vyjde 15 milionů nebo 500 obcí, hned víte, že něco nesedí.</p>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Nahrajte</strong> do nového chatu v Claude nebo ChatGPT soubor <em>obyvatele-obci-2025.xlsx</em> ze složky <em>statistiky</em>.</p></li>
  <li><p><strong>Zadejte tohle zadání pro úklid:</strong></p></li>
</ol>

<p><strong>Uklidíš mi tabulku obyvatele-obci-2025.xlsx (Zdroj: ČSÚ) tak, aby z ní vznikla čistá datová tabulka jen pro jednotlivé obce ČR. Postupuj přesně takto:<br>
1. Prohlédni si hlavičku, mezisoučty a patičku souboru a popiš mi, jak v tabulce poznáš řádky za celou ČR, kraje a okresy oproti řádkům jednotlivých obcí.<br>
2. Vytvoř čistou tabulku s jedním řádkem srozumitelných českých názvů sloupců (bez diakritiky a mezer v názvech nebo přehledně česky, bez sloučených buněk).<br>
3. Ponech jen řádky jednotlivých obcí. Kód obce ulož jako text, aby se neztratily případné úvodní nuly, a počty obyvatel i průměrný věk jako čísla.<br>
4. Napiš mi kontrolní souhrn: kolik řádků bylo v původním souboru, kolik řádků jsi odstranil (a jaké typy to byly), kolik obcí zůstalo a jaký je součet obyvatel všech ponechaných obcí. Porovnej tento součet s řádkem pro celou ČR z původního souboru.<br>
5. Výsledek připrav ke stažení jako nový soubor obyvatele-obci-2025-ciste.xlsx.</strong></p>

<ol>
  <li><p><strong>Přečtěte si kontrolní souhrn</strong> dřív, než soubor stáhnete. Sedí součet všech ponechaných obcí přesně na řádek pro celou Českou republiku z původního souboru? Pokud se liší byť o jednoho obyvatele, zeptejte se AI, odkud rozdíl pochází (například vojenské újezdy nebo jiný speciální řádek).</p></li>
  <li><p><strong>Stáhněte si soubor</strong> <em>obyvatele-obci-2025-ciste.xlsx</em> a uložte si ho do své složky <em>Tabulky s AI</em>. Otevřete ho v Excelu nebo Google Tabulkách a podívejte se na první a poslední řádek – nejsou tam žádné prázdné řádky ani poznámky?</p></li>
  <li><p><strong>Zopakujte stejný úklid</strong> i pro druhý soubor <em>obyvatele-obci-2024.xlsx</em> a uložte ho jako <em>obyvatele-obci-2024-ciste.xlsx</em>. V páté lekci oba čisté soubory spojíte dohromady.</p></li>
</ol>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> měsíční výkazy z účetního systému nebo ERP mívají na začátku logo, název firmy, období a uprostřed mezisoučty po střediscích. Stejný kontrolní postup (součet čistých řádků proti řádku „Celkem“ z originálu) funguje na každém výkazu.</p></li>
  <li><p><strong>Učitelé:</strong> exporty ze školních systémů často mísí třídy s ročníkovými průměry. Než z nich necháte počítat souhrny, vždy odstraňte souhrnné řádky a ověřte celkový počet žáků (opět bez jmen).</p></li>
  <li><p><strong>Živnostníci:</strong> bankovní výpisy a exporty z e-shopu mívají v prvních řádcích číslo účtu a počáteční zůstatek. Čistá tabulka s jedním řádkem hlavičky vám ušetří ruční mazání každý měsíc.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Máte uložené oba čisté soubory: <em>obyvatele-obci-2025-ciste.xlsx</em> a <em>obyvatele-obci-2024-ciste.xlsx</em>?</p></li>
  <li><p>Má každý z nich jen jeden řádek hlavičky a žádné sloučené buňky?</p></li>
  <li><p>Sedí součet obyvatel ze všech obcí přesně na celkový údaj za Českou republiku v původních souborech ČSÚ?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Tabulka pro lidské oči (s vícenásobnými hlavičkami a mezisoučty) není totéž co čistá datová tabulka pro výpočty.</p></li>
  <li><p>Při úklidu vždy chtějte po AI seznam odstraněných řádků a kontrolní součet proti originálu.</p></li>
  <li><p>Kódy (obcí, faktur, PSČ) ukládejte jako text, čísla jako čísla – vyhnete se ztraceným nulám na začátku.</p></li>
</ul>

<p>Zítra se pustíme do nejčastější české noční můry v tabulkách: souborů CSV se středníkem, čárkou, rozbitou diakritikou a desetinnou tečkou – a načteme správně tabulku inflace.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f2-q1",
  "question": "AI vám uklidila tabulku obyvatel obcí a odstranila z ní řádky krajů a okresů. Jak nejrychleji ověříte, že nesmazala nějakou obec nebo nenechala v tabulce mezisoučet?",
  "options": [
    { "id": "a", "text": "Prohlédnete si prvních pět řádků čisté tabulky a zkontrolujete, že v nich jsou jen názvy obcí." },
    { "id": "b", "text": "Porovnáte součet obyvatel všech ponechaných obcí s řádkem za celou ČR v původním souboru a zkontrolujete počet odstraněných řádků." },
    { "id": "c", "text": "Zeptáte se AI, jestli si je jistá, že úklid proběhl správně." }
  ],
  "correct_option_id": "b",
  "explanation": "Kontrolní součet proti řádku za celou ČR okamžitě odhalí jak chybějící obec, tak zapomenutý mezisoučet. Prvních pět řádků ani ujištění od AI takovou chybu neodhalí."
}
```
