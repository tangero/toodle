# Tabulky a data s AI - Lekce 4

## Metadata

- Kurz: Tabulky a data s AI
- Lekce: 4
- Název: Otázky na data: filtr, pořadí, změna v čase
- Předmět e-mailu: Lekce 4: Jak se tabulky zeptat na filtr, pořadí a změnu v čase
- Preheader: Kolik lidí přibylo ve vaší obci mezi lety 2024 a 2025 a proč procenta někdy klamou.
- Délka čtení: 6 minut
- Ověření faktů: Pracuje se soubory obyvatele-obci-2024-ciste.xlsx a obyvatele-obci-2025-ciste.xlsx připravenými v lekci 2 ze sady statistiky.zip (Zdroj: ČSÚ, CC BY 4.0).

## Tělo e-mailu

```html
<p>Dobré ráno.</p>

<p>Máte uklizenou tabulku obyvatel z lekce 2 a čistou tabulku inflace z lekce 3. Dnes s daty konečně začnete dělat to, kvůli čemu tabulky otevíráte: budete se jich ptát. Naučíte se tři nejčastější datové dotazy – filtr, pořadí a změnu v čase – a připravíte si první výpočet pro přehled <strong>Moje obec v číslech</strong>: změnu počtu obyvatel vaší obce z roku 2024 na rok 2025.</p>

<h3><strong>1. Tři základní otázky na každou tabulku</strong></h3>

<p>Většina každodenních úkolů v Excelu se skládá ze tří jednoduchých operací:</p>

<ul>
  <li><p><strong>Filtr:</strong> vybrat jen podmnožinu řádků, například obce z jednoho okresu nebo obce nad 5 000 obyvatel.</p></li>
  <li><p><strong>Pořadí (žebříček):</strong> seřadit vybrané řádky od největšího po nejmenší, třeba deset nejrychleji rostoucích obcí nebo pět největších položek výdajů.</p></li>
  <li><p><strong>Změna v čase:</strong> porovnat stejnou věc ve dvou obdobích. Tady je klíčové chtít vždy <strong>obě čísla najednou – absolutní rozdíl i procentní změnu</strong>.</p></li>
</ul>

<p>Proč nestačí jen procenta? Představte si vesnici se 40 obyvateli, do které se přistěhuje čtyřčlenná rodina. Obec vyroste o 10 % a v žebříčku procentního růstu bude na špici celé republiky, i když šlo jen o čtyři lidi. Naopak u města s 50 000 obyvateli znamená přírůstek 500 lidí pouhé 1 %. Teprve obě čísla vedle sebe dávají pravdivý obraz.</p>

<h3><strong>2. Ptejte se přesně na definici</strong></h3>

<p>Když AI napíšete „najdi největší obce v okolí“, neví, co znamená „okolí“ ani kolik obcí chcete. Vymyslí si vlastní definici a vy nebudete vědět jakou. Lepší zadání přesně řekne: podle jakého sloupce filtrovat, podle čeho řadit, kolik řádků vypsat a jak spočítat rozdíl (například <em>rok 2025 minus rok 2024</em>).</p>

<p>Totéž platí u průměru a mediánu. Když v jednom okrese leží krajské město a kolem něj třicet malých vesnic, průměrná velikost obce bude vytažená vysoko nahoru jedním velkým městem. Medián (prostřední hodnota po seřazení) ukáže, jak velká je typická obec.</p>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Nahrajte</strong> do nového chatu v Claude nebo ChatGPT oba čisté soubory z lekce 2: <em>obyvatele-obci-2024-ciste.xlsx</em> a <em>obyvatele-obci-2025-ciste.xlsx</em> (Zdroj: ČSÚ). Pokud jste si je ještě neuklidili, stáhněte si <a target="_blank" rel="noopener noreferrer nofollow" href="https://skola.aivefirmach.cz/soubory/statistiky.zip">sadu Statistiky (ZIP)</a> a nejprve proveďte úklid z lekce 2.</p></li>
  <li><p><strong>Zadejte otázku na svou obec</strong> (doplňte její přesný název a pro jistotu i okres, pokud existuje víc obcí stejného jména):</p></li>
</ol>

<p><strong>V nahraných čistých tabulkách obyvatel obcí ČR (Zdroj: ČSÚ) najdi obec [vaše obec] v obou letech (2024 i 2025). Pokud v tabulce existuje víc obcí se stejným názvem, vypiš všechny s jejich kódem obce a zeptej se, kterou mám na mysli.<br>
Pro vybranou obec spočítej:<br>
1. Počet obyvatel k 1. 1. 2024 a k 1. 1. 2025, absolutní změnu (2025 minus 2024) a procentní změnu na 2 desetinná místa.<br>
2. Změnu průměrného věku mezi lety 2024 a 2025.<br>
3. Jak si obec stojí velikostí: kolikáté místo má podle počtu obyvatel v roce 2025 v celé ČR a kolik obcí v tabulce je větších než ona.<br>
4. Najdi 5 obcí s nejbližším počtem obyvatel k mé obci v roce 2025 a ukaž přehlednou tabulku srovnání.<br>
Uveď přesný výpočet (čitatel i jmenovatel procentní změny), ať si ho můžu zkontrolovat na kalkulačce.</strong></p>

<ol>
  <li><p><strong>Ověřte výpočet na kalkulačce.</strong> Vezměte počet obyvatel 2025, odečtěte rok 2024 a výsledek vydělte rokem 2024 (pak vynásobte 100). Sedí to přesně s procentní změnou, kterou napsala AI? Pozor na častou chybu: někdy se omylem dělí novějším rokem místo výchozím rokem 2024.</p></li>
  <li><p><strong>Uložte si výsledek</strong> pro vaši obec do poznámkového dokumentu k miniprojektu <em>Moje obec v číslech</em> – použijete ho v závěrečném přehledu.</p></li>
</ol>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>Kancelář:</strong> při meziročním srovnání nákladů po odděleních chtějte vždy absolutní rozdíl v korunách i procentní změnu, a přidejte filtr „jen položky nad 10 000 Kč“, aby žebříček nezaplavily drobné haléřové skoky.</p></li>
  <li><p><strong>Učitelé:</strong> u srovnání výsledků tříd v pololetí a na konci roku se ptejte na medián i rozptyl, ne jen na průměr – jeden výrazný výkyv totiž průměr snadno zkreslí.</p></li>
  <li><p><strong>Živnostníci:</strong> porovnejte si letošní a loňské tržby podle typů služeb nebo odběratelů (po odstranění osobních údajů) a nechte vypsat pět služeb s největším nárůstem i poklesem v korunách.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Máte spočítanou absolutní i procentní změnu počtu obyvatel vaší obce mezi lety 2024 a 2025?</p></li>
  <li><p>Ověřili jste na kalkulačce, že AI dělila výchozím rokem 2024, ne rokem 2025?</p></li>
  <li><p>Nedošlo k záměně vaší obce za jinou obec se stejným názvem?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>U každé změny v čase chtějte absolutní rozdíl i procentní změnu – samotná procenta na malých číslech klamou.</p></li>
  <li><p>V zadání přesně definujte filtr, řazení i to, čím se při výpočtu procent dělí.</p></li>
  <li><p>Při srovnání skupin se hodí znát nejen průměr, ale i medián.</p></li>
</ul>

<p>Zítra spojíme celé dvě tabulky obyvatel (2024 a 2025) do jediného souboru podle společného klíče – a ukážeme si, proč spojovat podle názvu obce je past.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```

## Kontrolní otázka

```json
{
  "id": "f4-q1",
  "question": "Obec A vyrostla z 50 na 55 obyvatel (+10 %). Město B vyrostlo z 20 000 na 20 400 obyvatel (+2 %). Jak je nejlépe popsat ve zprávě?",
  "options": [
    { "id": "a", "text": "Uvést jen procentní změnu, protože na jednom ukazateli snadno porovnáte malé vesnice i velká města." },
    { "id": "b", "text": "Zprůměrovat obě procentní změny a uvést, že srovnávaný region rostl v průměru o 6 % za jeden rok." },
    { "id": "c", "text": "Uvést u obou obcí absolutní změnu počtu obyvatel i procentní změnu, aby byl vidět skutečný rozsah." }
  ],
  "correct_option_id": "c",
  "explanation": "Samotná procenta na malém základu (50 lidí) vypadají dramaticky, zatímco velký přírůstek ve městě vypadá v procentech nenápadně. Absolutní i procentní údaj vedle sebe dávají pravdivý obraz."
}
```
