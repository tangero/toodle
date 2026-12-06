# Tabulky a data s AI - Lekce 1

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 1
- Název: Co AI s tabulkou opravdu dělá: kdy počítá a kdy odhaduje
- Předmět e-mailu: Lekce 1: Kdy AI nad tabulkou počítá a kdy jen tipuje
- Preheader: Stačí jeden pohled na to, jestli nástroj spustil výpočet, nebo odpovídá od oka.
- Délka čtení: 7 minut
- Ověření faktů: Spouštění kódu pro analýzu tabulek ověřeno 16. 11. 2026 podle dokumentace help.openai.com (Data analysis with ChatGPT) a support.claude.com (Analysis tool / code execution). Konkrétní číselné limity velikosti souborů a tarifů se neuvádějí. Data v balíčku statistiky.zip pocházejí z ČSÚ (Zdroj: ČSÚ, licence CC BY 4.0).

## Tělo e-mailu

```html
<p>Dobré ráno a vítejte v kurzu <strong>Tabulky a data s AI</strong>.</p>

<p>Možná jste už někdy zkopírovali pár řádků z Excelu do chatu, zeptali se na součet a AI vám s naprostým klidem vrátila číslo, které nesedělo. Není to náhoda. Jazykový model sám o sobě není kalkulačka – je to textový nástroj, který předpovídá další slova. Teprve když k práci s tabulkou spustí pomocný výpočetní kód, dokáže počítat přesně.</p>

<p>V tomhle kurzu se nebudete učit vzorce Excelu ani programovat. Naučíte se AI říkat přesně, co má s tabulkou udělat, a hlavně jak po ní každé číslo rychle ověřit. Během deseti lekcí si na skutečných veřejných datech sestavíte jednostránkový přehled <strong>Moje obec v číslech</strong> pro město nebo vesnici podle vlastního výběru.</p>

<p>Dnes si stáhnete cvičná data, položíte první otázku nad tabulkou obyvatel a jedno číslo ověříte ručně.</p>

<h3><strong>1. Dva režimy: odhad z textu versus skutečný výpočet</strong></h3>

<p>Když se AI zeptáte na číslo z tabulky, může se stát jedna ze dvou věcí:</p>

<ul>
  <li><p><strong>AI jen čte text a odhaduje.</strong> To se děje hlavně tehdy, když tabulku jen zkopírujete do zprávy, nebo když nástroj nemá zapnuté spouštění kódu. U malého seznamu se často trefí, ale u stovek řádků se snadno splete v součtu, přeskočí řádek nebo zamění sloupce.</p></li>
  <li><p><strong>AI nahraje soubor a spustí výpočetní kód.</strong> V ChatGPT i v Claude se při práci se souborem XLSX nebo CSV na pozadí spustí krátký skript (obvykle v jazyce Python), který tabulku načte a spočítá výsledek přesně jako kalkulačka. V rozhraní to poznáte podle nenápadného řádku nebo rozbalovacího bloku typu „Analyzuji“, „View analysis“ nebo ikonky kódu.</p></li>
</ul>

<p>První zlaté pravidlo práce s daty proto zní: <strong>tabulky do AI nahrávejte jako soubor (XLSX nebo CSV), ne jako rozházený text zkopírovaný do chatu, a vždy chtějte vědět, jak k číslu došla.</strong></p>

<h3><strong>2. Co se může pokazit, i když AI počítá přesně</strong></h3>

<p>Spuštěný výpočet zaručí, že se AI nesplete v malé násobilce. Nezaručí ale, že vybrala správné sloupce a řádky. Tabulky z reálného světa mívají na začátku titulek, třířádkovou hlavičku se sloučenými buňkami a mezi daty vložené popisné řádky. Pokud si AI tabulku nejdřív neprohlédne, snadno zamění sloupce muži, ženy a celkem, nebo klidně sečte sloupec s průměrným věkem, což nedává žádný smysl.</p>

<p>Proto před jakýmkoli výpočtem vždycky žádáme <strong>průzkum tabulky</strong>: kolik má řádků, jaké má sloupce a co je na prvních řádcích.</p>

<h3><strong>3. Stáhněte si cvičná data pro celý kurz</strong></h3>

<p>Pro miniprojekt <strong>Moje obec v číslech</strong> budeme používat balíček veřejných dat Českého statistického úřadu (Zdroj: ČSÚ, licence CC BY 4.0). Stáhněte si ho teď a rozbalte do nové složky v počítači, například <em>Tabulky s AI</em>:</p>

<p><a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/statistiky.zip">Stáhnout cvičnou sadu Statistiky (ZIP, 1,5 MB)</a></p>

<p>Uvnitř najdete pět souborů: počty obyvatel obcí k 1. 1. 2024 (<em>obyvatele-obci-2024.xlsx</em>) a k 1. 1. 2025 (<em>obyvatele-obci-2025.xlsx</em>), tabulku inflace (<em>inflace-isc-csu.csv</em>), mzdy podle odvětví (<em>mzdy-podle-odvetvi-csu.xlsx</em>) a textový soubor <em>ZDROJE.txt</em>. Ten si nechte ve složce – připomíná licenci a povinnost uvádět <strong>Zdroj: ČSÚ</strong>.</p>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Rozbalte</strong> stažený balíček <em>statistiky.zip</em> a vyberte si jednu obec v Česku, kterou znáte – vaše bydliště, rodné město nebo chalupu. S touhle obcí budete pracovat celý kurz.</p></li>
  <li><p><strong>Otevřete nový chat</strong> v Claude nebo ChatGPT a nahrajte soubor <em>obyvatele-obci-2025.xlsx</em>.</p></li>
  <li><p><strong>Pošlete tohle zadání</strong> (nahraďte název obce vlastní volbou):</p></li>
</ol>

<p><strong>Nahrál jsem tabulku počtu obyvatel obcí ČR k 1. 1. 2025 (Zdroj: ČSÚ). Nejdřív mi napiš, kolik má soubor listů, jak vypadá prvních deset řádků a jaké jsou v tabulce sloupce. Pak v tabulce najdi obec [vaše obec] a vypiš přesně: celkový počet obyvatel, počet mužů, počet žen a průměrný věk. Uveď číslo řádku v původním souboru, ze kterého jsi údaje vzal, a ověř, že součet mužů a žen přesně sedí na celkový počet obyvatel.</strong></p>

<ol>
  <li><p><strong>Podívejte se, jestli AI spustila výpočet</strong> (zobrazila krok analýzy nebo kód). Pokud odpověděla bez spuštění kódu, připište: <em>Spočítej to prosím pomocí kódu přímo ze souboru, neodhaduj.</em></p></li>
  <li><p><strong>Ověřte jedno číslo ručně.</strong> Otevřete soubor <em>obyvatele-obci-2025.xlsx</em> v Excelu, Google Tabulkách nebo LibreOffice Calc, stiskněte Ctrl+F (na Macu Cmd+F), najděte svou obec a porovnejte celkový počet obyvatel s odpovědí AI. Zkontrolujte také, jestli sedí číslo řádku.</p></li>
</ol>

<p>Pokud má vaše obec stejný název jako jiná vesnice v jiném okrese (například Lhota nebo Nová Ves), všimněte si, jestli vás na to AI sama upozornila. Pokud ne, ptejte se jí i na kód obce nebo okres.</p>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> jakmile dostanete cizí export z účetnictví nebo skladu, první otázka na AI nemá být „jaký je součet“, ale „ukaž mi prvních deset řádků a vysvětli strukturu sloupců“.</p></li>
  <li><p><strong>Učitelé:</strong> při práci s výsledky testů nebo docházkou žáků si hlídejte, aby AI nepočítala průměr z textu zkopírovaného do chatu – a než soubor nahrajete, vždy odstraňte jména žáků.</p></li>
  <li><p><strong>Živnostníci:</strong> export z fakturačního programu mívá na konci řádek „Celkem“. Když ho neodhalíte při prvním průzkumu, AI vám tržby klidně zdvojnásobí.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Máte rozbalený balíček <em>statistiky.zip</em> a vybranou obec pro celý kurz?</p></li>
  <li><p>Viděli jste v rozhraní AI, že soubor skutečně zpracovala výpočtem, ne odhadem?</p></li>
  <li><p>Sedí ručně ověřený počet obyvatel vaší obce v tabulkovém programu na jednotku přesně s tím, co vrátila AI?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Jazykový model sám o sobě neumí spolehlivě sčítat – přesné výsledky dává až tehdy, když nad nahraným souborem spustí výpočetní kód.</p></li>
  <li><p>Tabulky do AI nahrávejte jako soubory (XLSX, CSV), ne jako zkopírovaný text.</p></li>
  <li><p>První krok nad neznámou tabulkou je vždy průzkum struktury a jedno ručně ověřené číslo v původním souboru.</p></li>
</ul>

<p>Zítra se podíváme na to, proč tabulka obyvatel z dneška zatím nejde rovnou filtrovat – a necháme AI uklidit vícenásobnou hlavičku i vložené popisné řádky okresů.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f1-q1",
  "question": "Potřebujete rychle zjistit součet a průměr z tabulky s 500 řádky. Který postup dá nejspolehlivější výsledek?",
  "options": [
    { "id": "a", "text": "Zkopírujete všech 500 řádků jako prostý text do chatu a požádáte AI, ať hodnoty rovnou sečte a zprůměruje." },
    { "id": "b", "text": "Nahrajete tabulku jako snímek obrazovky v PDF a necháte AI odhadnout výsledný součet i průměr po sloupcích." },
    { "id": "c", "text": "Nahrajete soubor XLSX nebo CSV, necháte AI prozkoumat sloupce, spočítat výsledek kódem a číslo ověříte." }
  ],
  "correct_option_id": "c",
  "explanation": "Když tabulku nahrajete jako soubor a AI spustí výpočetní kód, počítá přesně místo odhadování z textu. Průzkum struktury a ruční ověření zároveň zachytí případné mezisoučty nebo posunuté hlavičky."
}
```
