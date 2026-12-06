# Tabulky a data s AI - Lekce 2

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 2
- Název: Úklid tabulky: vícenásobné hlavičky, popisné řádky okresů a mezisoučty
- Předmět e-mailu: Lekce 2: Jak nechat AI uklidit špinavou tabulku
- Preheader: Titulek, tři řádky hlavičky a 76 popisných řádků okresů mezi obcemi. Za pět minut z toho bude čistý XLSX.
- Délka čtení: 7 minut
- Ověření faktů: Struktura souborů obyvatele-obci-2024.xlsx a obyvatele-obci-2025.xlsx ověřena přímo na datech: 6 341 řádků celkem (titulek, třířádková česko-anglická hlavička, prázdný řádek před daty, 6 258 obcí s čísly a 76 popisných řádků „Okres …“ bez čísel; řádky krajů ani řádek ČR v souboru nejsou). Prostý součet obcí je 10 900 555 (k 1. 1. 2024) a 10 909 500 (k 1. 1. 2025). Data: Zdroj: ČSÚ (CC BY 4.0).

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Včera jste si prohlédli soubor <em>obyvatele-obci-2025.xlsx</em> (Zdroj: ČSÚ) a našli v něm svou obec. Možná jste si hned všimli, proč se takové tabulky špatně filtrují i v Excelu: nahoře je titulek, třířádková česko-anglická hlavička se sloučenými buňkami a prázdný řádek před daty, a mezi 6 258 obcemi je vložených 76 popisných řádků „Okres …“ bez čísel (jen popisek v prvním sloupci).</p>

<p>Takových „lidských“ tabulek dostáváte v práci většinu. Jsou udělané pro oči a pro tisk, ne pro výpočty. Dnes necháte AI takovou tabulku uklidit do podoby, ze které už půjde počítat, filtrovat i kreslit grafy bez jediné skryté pasti.</p>

<h3><strong>1. Jak vypadá čistá datová tabulka</strong></h3>

<p>Dobře uklizená tabulka splňuje čtyři jednoduchá pravidla:</p>

<ul>
  <li><p><strong>Přesně jeden řádek hlavičky</strong> na samém začátku, s jasnými a jedinečnými názvy sloupců (například <em>kod_obce</em>, <em>nazev_obce</em>, <em>obyvatele_celkem</em>).</p></li>
  <li><p><strong>Žádné sloučené buňky</strong> ani prázdné okrasné řádky mezi hlavičkou a daty.</p></li>
  <li><p><strong>Jeden typ věci na každém řádku.</strong> Pokud tabulka obsahuje obce, nemají se v ní míchat popisné řádky okresů, nadpisy sekcí ani vložené mezisoučty.</p></li>
  <li><p><strong>Čísla jsou uložená jako čísla,</strong> ne jako text s mezerami, a poznámky pod čarou jsou pryč ze spodku tabulky (patří do samostatného listu nebo do poznámek).</p></li>
</ul>

<p>Když tyhle čtyři věci neodstraníte hned na začátku, projeví se v nejhorší chvíli: filtr nebo řazení se zadrhne na sloučených hlavičkách a prázdných popisných řádcích okresů, a v jiných firemních tabulkách s mezisoučty klidně sečtete stejné částky dvakrát.</p>

<h3><strong>2. Proč AI nesmíte říct jen „ukliď tu tabulku“</strong></h3>

<p>Obecné zadání typu „vyčisti soubor“ je riskantní. AI může omylem smazat i obce, které mají v názvu slovo „okres“ nebo neobvyklý kód, případně potichu zahodit sloupec, o kterém si myslí, že není důležitý.</p>

<p>Bezpečný postup má vždycky tři části: <strong>1) pojmenovat, co má zmizet a podle jakého pravidla, 2) vyžádat si souhrn odstraněných řádků, 3) zkontrolovat kontrolní součet.</strong> U obyvatel Česka máme přesnou pojistku z údajů ČSÚ – v obou souborech je přesně <strong>6 258 obcí</strong> a celkový počet obyvatel činí <strong>10 909 500 k 1. 1. 2025</strong> (a <strong>10 900 555 k 1. 1. 2024</strong>). Řádek „Česká republika“ ani řádky krajů v souboru nejsou, takže po úklidu porovnáváte součet obcí právě s těmito oficiálními údaji ČSÚ.</p>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Nahrajte</strong> do nového chatu v Claude nebo ChatGPT soubor <em>obyvatele-obci-2025.xlsx</em> ze složky <em>statistiky</em>.</p></li>
  <li><p><strong>Zadejte tohle zadání pro úklid:</strong></p></li>
</ol>

<p><strong>Uklidíš mi tabulku obyvatele-obci-2025.xlsx (Zdroj: ČSÚ) tak, aby z ní vznikla čistá datová tabulka jen pro jednotlivé obce ČR. Postupuj přesně takto:<br>
1. Prohlédni si začátek souboru (titulek, třířádkovou hlavičku, prázdný řádek) i vložené popisné řádky „Okres …“ bez čísel a popiš mi, podle jakého pravidla odlišíš řádky jednotlivých obcí od hlaviček, prázdných a popisných řádků.<br>
2. Vytvoř čistou tabulku s jedním řádkem srozumitelných českých názvů sloupců (bez diakritiky a mezer v názvech nebo přehledně česky, bez sloučených buněk).<br>
3. Ponech jen řádky jednotlivých obcí. Kód obce ulož jako text, aby se neztratily případné úvodní nuly, a počty obyvatel i průměrný věk jako čísla.<br>
4. Napiš mi kontrolní souhrn: kolik řádků bylo v původním souboru, kolik řádků jsi odstranil (a jaké typy to byly – hlavičky, prázdné řádky, 76 popisných řádků okresů), kolik obcí zůstalo a jaký je součet obyvatel všech ponechaných obcí. Ověř, že zůstalo přesně 6 258 obcí a součet sedí na celkový údaj ČSÚ 10 909 500 (pro soubor 2024 je to 10 900 555).<br>
5. Výsledek připrav ke stažení jako nový soubor obyvatele-obci-2025-ciste.xlsx.</strong></p>

<ol>
  <li><p><strong>Přečtěte si kontrolní souhrn</strong> dřív, než soubor stáhnete. Zůstalo přesně <strong>6 258 obcí</strong> a sedí součet všech ponechaných obcí přesně na <strong>10 909 500 obyvatel</strong> k 1. 1. 2025 (u souboru za rok 2024 na <strong>10 900 555</strong>)? Pokud se číslo liší byť o jednu obec nebo obyvatele, zeptejte se AI, odkud rozdíl pochází.</p></li>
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
  <li><p>Sedí počet ponechaných obcí (6 258) a součet obyvatel přesně na celkový údaj ČSÚ (10 909 500 za rok 2025 a 10 900 555 za rok 2024)?</p></li>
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
  "question": "Uklidili jste tabulku obyvatel obcí od titulku, třířádkové hlavičky, prázdného řádku a 76 popisných řádků okresů. Jak nejspolehlivěji ověříte výsledek?",
  "options": [
    { "id": "a", "text": "Zkontrolujete, že zbylo 6 258 obcí, součet sedí na údaj ČSÚ a AI vypsala všechny odstraněné řádky." },
    { "id": "b", "text": "Prohlédnete si prvních deset a posledních deset řádků v Excelu a zkontrolujete, že nikde nejsou mezery." },
    { "id": "c", "text": "Znovu tabulku nahrajete do nového chatu a zeptáte se AI, jestli v ní podle ní zůstaly jen české obce." }
  ],
  "correct_option_id": "a",
  "explanation": "Ověření přesného počtu 6 258 obcí, součtu obyvatel proti údaji ČSÚ (10 909 500 k 1. 1. 2025) a přehledu odstraněných řádků okamžitě odhalí chybějící obec i ponechaný popisný řádek."
}
```
