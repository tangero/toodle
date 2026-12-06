# AI pro učitele - Lekce 6

## Metadata

- Kurz: AI pro učitele
- Lekce: 6
- Název: Interaktivní procvičovací kvíz z odkazu
- Předmět e-mailu: Lekce 6: Interaktivní kvíz k vašemu tématu za pár minut
- Preheader: Žádné programování – kvíz s okamžitou zpětnou vazbou, který žák otevře v prohlížeči.
- Délka čtení: 7 minut
- Ověřit před publikací: aktuální podmínky sdílení Claude Artifacts (zda žák otevře sdílený odkaz bez vlastního účtu a jaké jsou věkové podmínky výrobce pro přístup nezletilých uživatelů). V lekci proto uvádíme i bezúčtovou alternativu (export HTML nebo vložení do školního LMS / promítání na tabuli).

## Tělo e-mailu

```html
<p>Dobré ráno,</p>

<p>papírový pracovní list a test už máte. Někdy ale žáci potřebují téma jen rychle procvičit s okamžitou zpětnou vazbou – doma před písemkou, v závěru hodiny na tabletech nebo společně na interaktivní tabuli. Dnes si k vašemu tématu necháte vytvořit <strong>interaktivní kvíz</strong> bez jediné řádky ručního programování.</p>

<h3><strong>1. Co je interaktivní artefakt a jak ho ukázat žákům</strong></h3>

<p>Claude umí vedle běžného textu vytvořit takzvaný <strong>artefakt</strong> (Artifact) – samostatné interaktivní okno přímo v prohlížeči, ve kterém běží funkční kvíz s tlačítky, vyhodnocením a vysvětlením správných odpovědí. Podobně umí ChatGPT vygenerovat jeden hotový soubor HTML, který otevřete v libovolném prohlížeči i bez internetu.</p>

<p>Před sdílením odkazu žákům ale vždy pamatujte na dvě praktické věci:</p>

<ul>
  <li><p><strong>Účet a věk žáků:</strong> podmínky služeb AI se mění a některé funkce vyžadují přihlášení nebo minimální věk uživatele. Nikdy po žácích nechtějte, aby si kvůli kvízu zakládali vlastní účet u AI.</p></li>
  <li><p><strong>Bezpečná cesta do každé třídy:</strong> buď si ověřte v anonymním okně prohlížeče, že sdílený odkaz funguje bez přihlášení, nebo si kvíz stáhněte jako jeden soubor <em>html</em> (případně ho promítejte ze svého počítače na tabuli či nahrajte do školního prostředí, jako je Moodle nebo Google Classroom).</p></li>
</ul>

<h3><strong>2. Zadání pro interaktivní procvičovací kvíz</strong></h3>

<p>Otevřete svůj projekt a napište zadání (můžete navázat přímo na včerejší test, ale požádejte o jiné otázky, ať si žáci neprocvičují přesně znění písemky):</p>

<p><em>„Vytvoř interaktivní procvičovací kvíz k tématu [vaše téma] pro žáky mého ročníku jako přehlednou webovou aplikaci (artefakt / samostatný HTML soubor).<br>
Požadavky:<br>
– 8 otázek s výběrem ze 3 nebo 4 možností (jiné formulace než ve včerejším testu),<br>
– po každé odpovědi okamžitě ukaž, zda je správná, a napiš krátké 1–2věté vysvětlení proč,<br>
– čistý, přehledný vzhled s velkým čitelným písmem a českými tlačítky (Další otázka, Zkusit znovu),<br>
– na konci zobraz celkové skóre a tlačítko pro zopakování chybně zodpovězených otázek,<br>
– nikde nepožaduj zadání jména žáka ani žádných osobních údajů.“</em></p>

<h3><strong>3. Testování kvízu očima žáka</strong></h3>

<p>Jakmile AI kvíz zobrazí, nestačí se na něj jen podívat. Celý ho proklikejte:</p>

<ul>
  <li><p>Vyzkoušejte alespoň jednu <strong>špatnou odpověď</strong> – zobrazí se vysvětlení správně a neprozradí kód nebo anglický text?</p></li>
  <li><p>Zkuste dojít až na konec a kliknout na <strong>Zkusit znovu</strong>.</p></li>
  <li><p>Pokud něco nefunguje (třeba tlačítko nereaguje nebo text přetéká), napište AI prostě jednou větou, co se stalo: <em>„Po kliknutí na Zkusit znovu se nevynuluje skóre, oprav to.“</em></p></li>
</ul>

<h3><strong>Dnešní úkol</strong></h3>

<ol>
  <li><p><strong>Nechte AI vytvořit interaktivní kvíz</strong> k vašemu tématu podle zadání z bodu 2.</p></li>
  <li><p><strong>Proklikejte všech 8 otázek</strong> – ověřte věcnou správnost odpovědí, vysvětlení i funkčnost tlačítek.</p></li>
  <li><p><strong>Ověřte sdílení bez přihlášení:</strong> pokud kvíz sdílíte přes odkaz (v Claude tlačítko <em>Publish</em> / sdílení artefaktu), otevřete odkaz v anonymním okně prohlížeče. Pokud po vás chce přihlášení, stáhněte kvíz jako soubor <em>04-kviz.html</em> a ověřte, že funguje po dvojkliku v prohlížeči.</p></li>
  <li><p><strong>Uložte si odkaz nebo soubor</strong> <em>04-kviz.html</em> do složky <em>Kurz AI pro učitele</em>.</p></li>
</ol>

<h3><strong>Pro vaši práci</strong></h3>

<ul>
  <li><p><strong>ZŠ 1. stupeň:</strong> kvíz skvěle funguje jako společné závěrečné opakování na interaktivní tabuli – žáci hlasují kartičkami A/B/C a kvíz obsluhujete vy ze svého počítače.</p></li>
  <li><p><strong>ZŠ 2. stupeň:</strong> zadejte AI, ať kvíz obsahuje i krátkou „nápovědu“ jako volitelné tlačítko u těžší otázky, aby si žák mohl nejdřív zkusit poradit sám.</p></li>
  <li><p><strong>SŠ:</strong> požádejte o procvičovací kartičky (flashcards) nebo kvíz zaměřený na rozlišování pojmů, které si žáci často pletou, a nahrajte samostatný HTML soubor do školního LMS.</p></li>
</ul>

<h3><strong>Kontrola</strong></h3>

<ul>
  <li><p>Proklikali jste všechny otázky včetně alespoň jedné chyby a tlačítka pro zopakování?</p></li>
  <li><p>Jsou všechny texty a tlačítka v bezchybné češtině a sedí každá správná odpověď?</p></li>
  <li><p>Nevyžaduje kvíz po žácích registraci ani zadávání jejich jména?</p></li>
  <li><p>Funguje odkaz v anonymním okně, nebo máte uložený funkční samostatný soubor <em>html</em>?</p></li>
</ul>

<h3><strong>Co si z dneška odnést</strong></h3>

<ul>
  <li><p>Interaktivní procvičování s okamžitým vysvětlením vytvoříte bez programování za pár minut.</p></li>
  <li><p>Po žácích nikdy nechtějte zakládání vlastních AI účtů – přístup vždy otestujte v anonymním okně nebo použijte samostatný HTML soubor či promítání na tabuli.</p></li>
  <li><p>Každý interaktivní kvíz je nutné předem celý proklikat, včetně špatných odpovědí.</p></li>
</ul>

<p>Zítra k témuž tématu připravíte patnáctiminutovou prezentaci do hodiny včetně poznámek pro učitele, aby slajdy nebyly přeplněné textem.</p>

<p>— <strong>Tým Školy AI</strong><br>Patrick a Andrea</p>
```


## Kontrolní otázka

```json
{
  "id": "e6-q1",
  "question": "Vytvořili jste v AI interaktivní procvičovací kvíz a chcete ho dát žákům k procvičení. Co musíte udělat předtím, než odkaz pošlete třídě?",
  "options": [
    { "id": "a", "text": "Poslat odkaz rovnou do třídního chatu a napsat žákům, ať si případně založí vlastní účet u AI." },
    { "id": "b", "text": "Celý kvíz proklikat (včetně špatných odpovědí), zkontrolovat věcnou správnost a v anonymním okně ověřit, že funguje bez přihlášení – případně použít stažený HTML soubor nebo promítání na tabuli." },
    { "id": "c", "text": "Doplnit do kvízu pole pro jméno a příjmení žáka, aby se výsledky ukládaly na veřejném odkazu." }
  ],
  "correct_option_id": "b",
  "explanation": "Žáci by si kvůli procvičování neměli zakládat účty u AI ani vkládat osobní údaje. Před nasazením vždy kvíz projděte, zkontrolujte odpovědi a ověřte, jak se otevírá bez přihlášení."
}
```
