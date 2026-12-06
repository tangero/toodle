# Tabulky a data s AI - Lekce 8

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 8
- Název: Vzorce, které zůstanou: tabulka, kterou jde dál upravovat
- Předmět e-mailu: Lekce 8: Jak dostat z AI tabulku se vzorci, ne mrtvá čísla
- Preheader: Když v Excelu přepíšete jedno číslo, zbytek se musí přepočítat sám. Stačí si o vzorce říct.
- Délka čtení: 7 minut
- Ověření faktů: Generování souborů XLSX s živými vzorci pomocí spouštění kódu v Claude a ChatGPT ověřeno jako spolehlivý postup v obou nástrojích; standardní formát XLSX ukládá anglické názvy funkcí (SUM, AVERAGE, IFERROR), které český Excel a Google Tabulky po otevření automaticky zobrazí v češtině. Data: Zdroj: ČSÚ (CC BY 4.0) a Rozpočet Prahy (CC0). Ověřit před publikací: aktuální stav a dostupnost přímých tabulkových integrací (Claude Sheets / Claude in Excel / tabulkové režimy v ChatGPT) na stránkách support.claude.com a help.openai.com; proto v těle lekce tyto doplňky neslibujeme jako jistotu.

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Když necháte AI spočítat tabulku a stáhnete si výsledek v XLSX, často v ní na první pohled všechno sedí. Jenže jakmile kliknete na buňku se součtem nebo s procentní změnou, zjistíte nemilou věc: je tam napevno zapsané číslo, ne vzorec. Říká se tomu „mrtvá tabulka“. Jakmile v ní příští týden opravíte jedinou částku, součty se nepřepočítají – a tabulka začne tiše lhát.</p>

<p>Dnes si ukážeme, jak AI říct, aby do souboru XLSX zapsala skutečné <strong>živé vzorce</strong>, a jak za patnáct vteřin ověříte, že tabulka funguje v Excelu, Google Tabulkách i LibreOffice Calc.</p>

<h3><strong>1. Živá tabulka versus mrtvá čísla</strong></h3>

<p>AI umí při tvorbě souboru XLSX zapsat do buněk buď hotový výsledek (třeba <em>12450</em>), nebo standardní tabulkový vzorec (třeba <em>=SUM(B2:B10)</em>). Pokud jí o vzorce výslovně neřeknete, většinou zapíše jen mrtvá čísla, protože výpočet udělala u sebe v kódu.</p>

<p>Dobrá zpráva je, že sami nemusíte vzorce umět psát. Stačí znát dvě věci:</p>

<ul>
  <li><p><strong>Říct AI, které sloupce a řádky mají být vzorce</strong> (součty, průměry, rozdíly, procentní změny, podíly na celku).</p></li>
  <li><p><strong>Použít standardní funkce.</strong> V souboru XLSX se vzorce vnitřně ukládají v angličtině (například <em>SUM</em>, <em>AVERAGE</em>, <em>IFERROR</em>), ale český Excel i Google Tabulky si je po otevření samy přeloží na české názvy (<em>SUMA</em>, <em>PRŮMĚR</em>). Nepotřebujete nic přepisovat – jen je dobré AI říct, ať používá běžné, univerzální funkce, ne exotické novinky, které starší Excel nezná.</p></li>
</ul>

<p>Výrobci AI postupně přidávají i vlastní tabulkové režimy a přímé propojení s tabulkovými editory, jejich dostupnost se ale liší podle tarifu a verze. Postup přes čistý soubor XLSX s živými vzorci má jednu obrovskou výhodu: funguje univerzálně a výsledný soubor patří jen vám.</p>

<h3><strong>2. Patnáctivteřinový test každé tabulky se vzorci</strong></h3>

<p>Když soubor stáhnete a otevřete v Excelu, Google Tabulkách nebo LibreOffice Calc, udělejte tři rychlé kroky:</p>

<ol>
  <li><p><strong>Klikněte na součet a na sloupec se změnou</strong> a podívejte se do řádku vzorců nahoře. Vidíte znaménko <strong>=</strong> a vzorec, nebo jen holé číslo?</p></li>
  <li><p><strong>Hledejte chybové značky:</strong> nesmí nikde svítit <em>#DIV/0!</em> (dělení nulou), <em>#VALUE!</em> (vzorec narazil na text místo čísla), <em>#NAME?</em> (neznámý název funkce) ani <em>#REF!</em> (rozbitý odkaz).</p></li>
  <li><p><strong>Udělejte zkoušku přepočtu:</strong> v jednom vstupním řádku na chvíli přepište číslo (třeba přidejte tisíc obyvatel) a sledujte, jestli se okamžitě přepočítá rozdíl, procenta i celkový součet dole. Pak změnu vraťte zpět přes Ctrl+Z (na Macu Cmd+Z).</p></li>
</ol>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Otevřete nový chat</strong> v Claude nebo ChatGPT a nahrajte svou spojenou tabulku z lekce 5: <em>obyvatele-obci-2024-2025.xlsx</em> (Zdroj: ČSÚ).</p></li>
  <li><p><strong>Nechte AI vytvořit upravitelnou srovnávací tabulku se živými vzorci</strong> pro váš miniprojekt <strong>Moje obec v číslech</strong> (nahraďte název obce vlastní volbou):</p></li>
</ol>

<p><strong>Ze souboru obyvatele-obci-2024-2025.xlsx (Zdroj: ČSÚ) vytvoř pro přehled „Moje obec v číslech“ srovnávací tabulku s mou obcí [vaše obec] a 9 dalšími obcemi s nejbližším počtem obyvatel v roce 2025 (celkem 10 řádků obcí + 1 souhrnný řádek dole).<br>
Vytvoř soubor obec-srovnani-vzorce.xlsx tak, aby všechny výpočty byly zapsané jako skutečné funkční Excel vzorce (ne natvrdo zapsaná čísla):<br>
- Sloupce: kod_obce (text), nazev_obce, obyvatele_2024 (vstupní číslo), obyvatele_2025 (vstupní číslo), zmena_osob (vzorec 2025 minus 2024), zmena_procenta (vzorec s IFERROR pro bezpečné dělení rokem 2024, formát procent s 2 desetinnými místy), podil_na_skupine (vzorec podílu obce na součtu všech 10 obcí v roce 2025, s absolutním odkazem $ na buňku součtu).<br>
- Na konec přidej řádek „Celkem / Průměr za skupinu“ se vzorci SUM pro počty obyvatel a změnu osob a s přepočtem celkové procentní změny skupiny (ne průměr z procent!).<br>
- Přidej čisté formátování (tučná hlavička, tisícové oddělovače, čitelná šířka sloupců) a pod tabulku řádek „Zdroj: ČSÚ“.<br>
- Ujisti se, že v žádném vzorci nevzniká chyba #DIV/0!, #VALUE! ani #NAME?, a vypiš mi použité vzorce z prvního datového řádku a ze souhrnného řádku.</strong></p>

<ol>
  <li><p><strong>Stáhněte si soubor</strong> <em>obec-srovnani-vzorce.xlsx</em>, otevřete ho v Excelu, Google Tabulkách nebo LibreOffice Calc a proveďte patnáctivteřinový test: zkontrolujte řádek vzorců, ověřte, že nikde nejsou chybové hlášky, a zkuste na chvíli změnit počet obyvatel jedné obce a pak vrátit změnu přes Ctrl+Z.</p></li>
  <li><p><strong>Všimněte si jednoho chytrého detailu</strong> v zadání: u souhrnného řádku jsme chtěli procentní změnu celé skupiny ze součtů, ne prostý průměr procent jednotlivých obcí. Průměr z procent totiž téměř nikdy nesedí s celkovou změnou skupiny.</p></li>
</ol>

<p><strong>Volitelný bonus:</strong> zkuste stejný princip na rozpočtu ze sady <a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/rozpocet-praha.zip">Rozpočet Prahy (ZIP)</a> – nejprve vyfiltrujte jen výdaje (položky <em>5xxx–6xxx</em>), pak nechte AI sečíst výdaje po oblastech (podle kódu <em>oblast</em>) a přidat sloupec „Podíl na celku“ a „Rozdíl upravený minus schválený“ pomocí živých vzorců.</p>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> jakoukoli kalkulaci rozpočtu, ceníku nebo plánu směny chtějte od AI jako XLSX se vzorci a barevně odlišenými vstupními buňkami – kolegové pak mohou měnit vstupy, aniž by rozbili výpočet.</p></li>
  <li><p><strong>Učitelé:</strong> šablona pro hodnocení projektu nebo bodování testu s živými vzorci pro součet bodů a návrh známky podle prahů se dá používat celý školní rok – měníte jen body.</p></li>
  <li><p><strong>Živnostníci:</strong> kalkulačka ceny zakázky (hodiny krát sazba, materiál, rezerva, DPH) se živými vzorci vám dovolí před zákazníkem nebo před odesláním nabídky během vteřiny upravit rozsah a vidět konečnou cenu.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Obsahují vypočtené sloupce v souboru <em>obec-srovnani-vzorce.xlsx</em> skutečné vzorce (začínají znaménkem <strong>=</strong>), ne napevno zapsaná čísla?</p></li>
  <li><p>Přepočítala se tabulka po zkušební úpravě jednoho vstupního čísla a vrátili jste změnu zpět?</p></li>
  <li><p>Neobjevila se v žádném políčku chyba <em>#DIV/0!</em>, <em>#VALUE!</em> nebo <em>#NAME?</em>?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Pokud AI neřeknete, aby použila živé vzorce, často zapíše jen mrtvá čísla, která se při další úpravě nepřepočítají.</p></li>
  <li><p>U souhrnného řádku vždy počítejte celkovou procentní změnu ze součtů, ne jako průměr dílčích procent.</p></li>
  <li><p>Každý soubor se vzorci prověřte patnáctivteřinovým testem: pohled do řádku vzorců, kontrola chyb a zkušební změna jednoho čísla.</p></li>
</ul>

<p>Zítra se zaměříme čistě na spolehlivost: přidáme do vaší tabulky samostatný list Poznámky k datům a ukážeme si, jak pomocí kontrolních součtů a otázky „ukaž postup“ odhalit i nenápadnou chybu dřív, než tabulku pošlete dál.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f8-q1",
  "question": "Stáhli jste z AI soubor XLSX s kalkulací a chcete za pár vteřin ověřit, že v něm jsou skutečné živé vzorce, ne napevno zapsaná čísla. Jak to poznáte?",
  "options": [
    { "id": "a", "text": "Kliknete na výsledek (má začínat znakem =) a zkušebně změníte vstup, zda se tabulka přepočítá." },
    { "id": "b", "text": "Ověříte v průzkumníku příponu .xlsx a zkontrolujete, že čísla mají správný oddělovač tisíců." },
    { "id": "c", "text": "Seřadíte řádky podle vypočteného sloupce a zkontrolujete, že žádné číslo nezůstalo zarovnané vlevo." }
  ],
  "correct_option_id": "a",
  "explanation": "Přípona .xlsx ani pěkné formátování nezaručují, že buňky obsahují vzorce. Teprve pohled do řádku vzorců a zkušební úprava vstupní hodnoty spolehlivě ukážou, že tabulka skutečně přepočítává."
}
```
