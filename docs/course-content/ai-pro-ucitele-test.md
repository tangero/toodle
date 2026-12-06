# AI pro učitele - závěrečný test

Sedm otázek s výběrem odpovědi (po 2 bodech) a dvě otevřené otázky (po 5 bodech). Celkem 24 bodů, k úspěchu je potřeba 70 %, tedy 17 bodů. Samotné otázky s výběrem (14 bodů) na certifikát nestačí, čtenář musí získat alespoň 3 body z otevřených otázek.

Poznámky k zadání testu v adminu:

- Hodnotitel (LLM) vidí u otevřené otázky text otázky, odpověď a rubriku. Kritéria jsou proto přehledně uvedena i přímo v zadání jako „V odpovědi uveďte“.
- Odpověď se před hodnocením ořízne na 2 000 znaků.
- Správné odpovědi u multiple_choice jsou rozložené: c, a, d, b, c, a, d.
- JSON níže odpovídá typu `TestQuestion` (`src/lib/types.ts`) a ověřuje se skriptem `scripts/import-courses.mjs`.

## Otázky a zdůvodnění

1. **Osobní údaje žáků v osobním účtu AI.** Správně c). Lekce 1.
2. **Stálé pokyny v projektu pro předmět a ročník.** Správně a). Lekce 2.
3. **Časový plán přípravy hodiny.** Správně d). Lekce 3.
4. **Diferenciace pracovního listu do tří úrovní.** Správně b). Lekce 4.
5. **Sdílení interaktivního kvízu žákům.** Správně c). Lekce 6.
6. **Prezentace do hodiny a poznámky pro učitele.** Správně a). Lekce 7.
7. **Zpětná vazba na žákovské práce a detektory AI.** Správně d). Lekce 8 a 10.
8. **Otevřená úloha 1 (5 bodů):** Zadání pro pracovní list ve dvou úrovních k tématu podle vlastního výběru. Lekce 2 a 4.
9. **Otevřená úloha 2 (5 bodů):** Jak zkontrolujete test vytvořený AI, než ho dáte žákům. Lekce 5.

## questions_json

```json
[
  {
    "id": "q1",
    "type": "multiple_choice",
    "question": "Který z následujících podkladů smíte bez obav vložit do svého osobního účtu AI při přípravě výuky?",
    "options": [
      {
        "id": "a",
        "text": "Naskenované doporučení z pedagogicko-psychologické poradny, pokud do zadání připíšu, ať AI jméno žáka neopakuje."
      },
      {
        "id": "b",
        "text": "Seznam žáků své třídy se známkami za první pololetí, když zapnu dočasný chat."
      },
      {
        "id": "c",
        "text": "Veřejný tematický plán učiva nebo vlastní obecné poznámky k hodině bez jakýchkoli jmen a údajů žáků."
      },
      {
        "id": "d",
        "text": "Fotografii podepsaného žákovského sešitu, aby AI rychleji našla pravopisné chyby."
      }
    ],
    "correct_option_id": "c",
    "max_points": 2
  },
  {
    "id": "q2",
    "type": "multiple_choice",
    "question": "Co patří do stálých pokynů v projektu pro váš předmět a ročník, aby AI psala použitelné výstupy?",
    "options": [
      {
        "id": "a",
        "text": "Předmět, ročník a přibližný věk žáků, způsob oslovování, požadovaná srozumitelnost jazyka a pokyn, aby si AI při nejistotě nevymýšlela."
      },
      {
        "id": "b",
        "text": "Jmenný seznam žáků s podpůrnými opatřeními a jejich osobní rodinné zázemí."
      },
      {
        "id": "c",
        "text": "Pouze jediná věta „piš jako dobrý učitel“, protože kratší zadání vždy funguje lépe."
      },
      {
        "id": "d",
        "text": "Přihlašovací údaje do školního informačního systému, aby si AI mohla načíst rozvrh."
      }
    ],
    "correct_option_id": "a",
    "max_points": 2
  },
  {
    "id": "q3",
    "type": "multiple_choice",
    "question": "Jak nejlépe zařídit, aby příprava 45minutové hodiny od AI byla ve třídě opravdu stihnutelná?",
    "options": [
      {
        "id": "a",
        "text": "Nechat AI naplánovat aktivity na celých 45 minut bez jakékoli rezervy."
      },
      {
        "id": "b",
        "text": "Nepsat do zadání délku hodiny, aby AI mohla vybrat nejlepší tempo sama."
      },
      {
        "id": "c",
        "text": "Požádat o 10 různých aktivit a v hodině je zrychlit."
      },
      {
        "id": "d",
        "text": "Zadat čistý čas na aktivity s rezervou (např. 40 + 5 minut), konkrétní pomůcky a součet minut i průběh upravit ve druhém kole podle své třídy."
      }
    ],
    "correct_option_id": "d",
    "max_points": 2
  },
  {
    "id": "q4",
    "type": "multiple_choice",
    "question": "Co je hlavním znakem dobře diferencovaného pracovního listu ve třech úrovních (A, B, C)?",
    "options": [
      {
        "id": "a",
        "text": "Úroveň A má jen jednu úlohu, úroveň B tři a úroveň C deset stejných úloh."
      },
      {
        "id": "b",
        "text": "Všechny varianty směřují ke stejnému cíli hodiny, ale liší se mírou opory (např. nabídka slov či vzorový krok) a hloubkou uvažování."
      },
      {
        "id": "c",
        "text": "Varianty jsou nadpisem označené jako „Pro slabší žáky“, „Pro průměrné“ a „Pro nejlepší“."
      },
      {
        "id": "d",
        "text": "Každá varianta procvičuje úplně jiné učivo z jiného ročníku."
      }
    ],
    "correct_option_id": "b",
    "max_points": 2
  },
  {
    "id": "q5",
    "type": "multiple_choice",
    "question": "Nechali jste AI vytvořit interaktivní procvičovací kvíz. Co musíte udělat předtím, než ho nabídnete žákům?",
    "options": [
      {
        "id": "a",
        "text": "Říct žákům, ať si založí vlastní účet u AI, kdyby jim odkaz nešel otevřít."
      },
      {
        "id": "b",
        "text": "Přidat do kvízu povinné pole pro jméno a e-mail žáka, aby se výsledky veřejně ukládaly."
      },
      {
        "id": "c",
        "text": "Proklikat všechny otázky (včetně chybných odpovědí), zkontrolovat správnost a v anonymním okně ověřit otevření bez přihlášení – nebo použít stažený HTML soubor či promítání."
      },
      {
        "id": "d",
        "text": "Zkontrolovat jen úvodní obrazovku, protože kód vygenerovaný AI neobsahuje chyby."
      }
    ],
    "correct_option_id": "c",
    "max_points": 2
  },
  {
    "id": "q6",
    "type": "multiple_choice",
    "question": "Jak zadat AI prezentaci do hodiny, aby fungovala jako opora výkladu, a ne jako zeď textu?",
    "options": [
      {
        "id": "a",
        "text": "Omezit obsah na snímku na několik krátkých odrážek a podrobné vysvětlení s otázkami pro třídu přesunout do poznámek pro učitele."
      },
      {
        "id": "b",
        "text": "Nechat AI napsat celý mluvený výklad přímo na snímky, aby si ho žáci mohli doslova opisovat."
      },
      {
        "id": "c",
        "text": "Vygenerovat PPTX bez předchozí kontroly osnovy a rovnou ho promítnout ve třídě."
      },
      {
        "id": "d",
        "text": "Nechat AI vygenerovat složité schémata plná českých popisků a vůbec je nekontrolovat."
      }
    ],
    "correct_option_id": "a",
    "max_points": 2
  },
  {
    "id": "q7",
    "type": "multiple_choice",
    "question": "Který postup platí při hodnocení žákovských prací a podezření na použití AI žákem?",
    "options": [
      {
        "id": "a",
        "text": "Online detektor AI je spolehlivý důkaz, podle kterého lze žákovi rovnou udělit pětku."
      },
      {
        "id": "b",
        "text": "Podepsané slohy lze nahrát do osobního účtu AI, pokud má účet vypnuté trénování modelů."
      },
      {
        "id": "c",
        "text": "AI může samostatně rozhodovat o známkách, když jí nahrajete předchozí známky žáka."
      },
      {
        "id": "d",
        "text": "Pro návrh zpětné vazby se používají jen anonymizované texty podle vašich kritérií a konečné hodnocení i rozhovor s žákem zůstávají vždy na učiteli."
      }
    ],
    "correct_option_id": "d",
    "max_points": 2
  },
  {
    "id": "q8",
    "type": "open_ended",
    "question": "Napište konkrétní zadání (prompt) pro AI, kterým si necháte připravit pracovní list ve dvou úrovních obtížnosti k tématu podle vlastního výběru. V odpovědi uveďte: pro jaký předmět a ročník list je, jaký je výukový cíl nebo klíčové pojmy, jak přesně se mají obě úrovně lišit (např. míra opory vs. rozšiřující úloha), jaké typy úloh a rozsah požadujete a jaký výstup chcete pro učitele (např. oddělený klíč). Rozsah odpovědi do 1 500 znaků.",
    "max_points": 5,
    "rubric": [
      {
        "id": "c1",
        "criterion": "Zadání jasně určuje kontext: předmět, ročník (nebo věk žáků) a konkrétní téma s cílem či klíčovými pojmy.",
        "points": 1
      },
      {
        "id": "c2",
        "criterion": "Smysluplně rozlišuje dvě úrovně obtížnosti ke stejnému učivu (např. varianta s oporou/nápovědou/vzorovým krokem vs. standardní nebo rozšiřující varianta, ne jen poloviční počet úloh).",
        "points": 2,
        "partial_points": 1,
        "guidance": "Plné 2 body za konkrétní didaktický rozdíl mezi úrovněmi; 1 bod pokud jen zmíní 'lehčí a těžší' bez upřesnění jak."
      },
      {
        "id": "c3",
        "criterion": "Specifikuje strukturu a rozsah pracovního listu (např. počet a typy úloh, čas na vypracování nebo rozsah na 1 stranu A4, jazyk přiměřený věku).",
        "points": 1
      },
      {
        "id": "c4",
        "criterion": "Požaduje praktický výstup pro učitele (např. oddělený klíč správných odpovědí) a neobsahuje žádné osobní údaje žáků.",
        "points": 1
      }
    ]
  },
  {
    "id": "q9",
    "type": "open_ended",
    "question": "Popište, jak zkontrolujete písemný test vytvořený pomocí AI, než ho vytisknete a dáte žákům. V odpovědi uveďte: jak ověříte věcnou správnost otázek a klíče, na co si dáte pozor u otázek s výběrem odpovědi (možnosti a–d), jak zkontrolujete bodování a kritéria pro otevřenou úlohu a jak ověříte srozumitelnost a jednoznačnost zadání z pohledu žáka. Rozsah odpovědi do 1 500 znaků.",
    "max_points": 5,
    "rubric": [
      {
        "id": "c1",
        "criterion": "Popíše kontrolu věcné správnosti a klíče (ověření faktů, výpočtů, správných odpovědí, oddělení klíče od zadání pro žáky).",
        "points": 2,
        "partial_points": 1,
        "guidance": "Plné 2 body za konkrétní kontrolu faktů/výpočtů a klíče; 1 bod za obecnou zmínku bez konkrétních kroků."
      },
      {
        "id": "c2",
        "criterion": "Uvede, co hlídat u výběrových otázek (jednoznačně jedna správná odpověď, podobná délka možností, smysluplné nesprávné možnosti bez zjevných nesmyslů).",
        "points": 1
      },
      {
        "id": "c3",
        "criterion": "Zkontroluje součet bodů a jasná kritéria hodnocení (hodnoticí tabulku) u otevřené úlohy.",
        "points": 1
      },
      {
        "id": "c4",
        "criterion": "Popíše ověření z pohledu žáka (např. vyplnit si test sám bez klíče, zkontrolovat přiměřenost věku, časovou náročnost a čitelnost tisku).",
        "points": 1
      }
    ]
  }
]
```
