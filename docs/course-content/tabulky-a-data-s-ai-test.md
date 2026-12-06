# Tabulky a data s AI - závěrečný test

Sedm otázek s výběrem odpovědi (po 2 bodech) a dvě otevřené otázky (po 5 bodech). Celkem 24 bodů, k úspěchu je potřeba 70 %, tedy 17 bodů. Samotné otázky s výběrem (14 bodů) na certifikát nestačí, čtenář musí získat body i z otevřených otázek.

Poznámky k zadání testu v adminu:

- Hodnotitel (LLM) vidí u otevřené otázky jen text otázky a odpověď. Kritéria jsou proto přímo v zadání jako „V odpovědi uveďte“.
- Odpověď se před hodnocením ořízne na 2 000 znaků.
- Správné odpovědi jsou rozložené: b, c, a, d, b, c, a.
- JSON níže odpovídá typu `TestQuestion` (`src/lib/types.ts`). Do databáze se test dostává skriptem `scripts/import-courses.mjs`, který JSON před importem zkontroluje (id, možnosti, správná odpověď, body, součet rubriky).

## Otázky a zdůvodnění

1. **Kdy AI nad tabulkou spolehlivě počítá?** Správně b). Lekce 1.
2. **Úklid tabulky s vícenásobnými hlavičkami a mezisoučty.** Správně c). Lekce 2.
3. **České CSV v jednom sloupci.** Správně a). Lekce 3.
4. **Proč u změny v čase uvádět absolutní rozdíl i procenta.** Správně d). Lekce 4.
5. **Společný klíč při spojování tabulek.** Správně b). Lekce 5.
6. **Otočení široké tabulky do dlouhého formátu.** Správně c). Lekce 6.
7. **Jak ověřit živé vzorce a list Poznámky k datům.** Správně a). Lekce 8 a 9.
8. **Otevřená:** zadání pro sloučení dvou tabulek obyvatel včetně kontroly. Lekce 2, 5 a 9.
9. **Otevřená:** kontrola grafu vráceného od AI. Lekce 7 a 9.

## questions_json

```json
[
  {
    "id": "q1",
    "type": "multiple_choice",
    "question": "Kdy můžete výsledkům výpočtů od AI nad rozsáhlou tabulkou nejlépe věřit?",
    "options": [
      {
        "id": "a",
        "text": "Když celou tabulku zkopírujete jako prostý text do chatu a požádáte o rychlý součet."
      },
      {
        "id": "b",
        "text": "Když tabulku nahrajete jako soubor (XLSX nebo CSV), AI spustí výpočetní kód a vy ověříte klíčové číslo v originálu."
      },
      {
        "id": "c",
        "text": "Když AI pošlete snímek obrazovky tabulky a zeptáte se na přibližný průměr."
      },
      {
        "id": "d",
        "text": "Když AI napíše, že si je výpočtem naprosto jistá."
      }
    ],
    "correct_option_id": "b",
    "max_points": 2
  },
  {
    "id": "q2",
    "type": "multiple_choice",
    "question": "AI vám vyčistila tabulku počtu obyvatel obcí ČR od třířádkové hlavičky a řádků krajů a okresů. Co nejlépe odhalí, jestli omylem neodstranila obec nebo nenechala mezisoučet?",
    "options": [
      {
        "id": "a",
        "text": "Zkontrolovat, že má tabulka tučné nadpisy sloupců."
      },
      {
        "id": "b",
        "text": "Podívat se na prvních pět řádků tabulky."
      },
      {
        "id": "c",
        "text": "Porovnat součet obyvatel všech ponechaných obcí s řádkem za celou ČR v původním souboru a projít seznam odstraněných řádků."
      },
      {
        "id": "d",
        "text": "Seřadit tabulku podle abecedy od A do Z."
      }
    ],
    "correct_option_id": "c",
    "max_points": 2
  },
  {
    "id": "q3",
    "type": "multiple_choice",
    "question": "Soubor CSV z ČSÚ se po dvojkliku v českém Excelu otevřel tak, že jsou všechny hodnoty natlačené v jednom sloupci A. Proč se to stalo?",
    "options": [
      {
        "id": "a",
        "text": "Soubor používá jako oddělovač sloupců čárku, zatímco český Excel po dvojkliku očekává středník."
      },
      {
        "id": "b",
        "text": "Soubor je prázdný a neobsahuje žádná čísla."
      },
      {
        "id": "c",
        "text": "Český Excel neumí otevřít žádný soubor stažený z internetu."
      },
      {
        "id": "d",
        "text": "Soubor obsahuje vzorce, které CSV nepodporuje."
      }
    ],
    "correct_option_id": "a",
    "max_points": 2
  },
  {
    "id": "q4",
    "type": "multiple_choice",
    "question": "Proč je při popisu změny v čase (například počtu obyvatel nebo tržeb) důležité uvádět absolutní rozdíl i procentní změnu?",
    "options": [
      {
        "id": "a",
        "text": "Protože Excel neumí zobrazit procenta bez absolutního čísla."
      },
      {
        "id": "b",
        "text": "Protože procentní změna se počítá dělením novějším rokem, a proto bývá nepřesná."
      },
      {
        "id": "c",
        "text": "Protože dvě čísla vedle sebe vypadají v tabulce odborněji."
      },
      {
        "id": "d",
        "text": "Protože samotná procenta mohou na malém základu vypadat dramaticky a na velkém základu naopak nenápadně."
      }
    ],
    "correct_option_id": "d",
    "max_points": 2
  },
  {
    "id": "q5",
    "type": "multiple_choice",
    "question": "Potřebujete spojit tabulku obyvatel obcí za rok 2024 a za rok 2025. Podle kterého sloupce je správné obě tabulky spojit?",
    "options": [
      {
        "id": "a",
        "text": "Podle názvu obce, protože je pro čtenáře nejsrozumitelnější."
      },
      {
        "id": "b",
        "text": "Podle jedinečného kódu obce uloženého jako text."
      },
      {
        "id": "c",
        "text": "Podle počtu obyvatel, protože je to číslo."
      },
      {
        "id": "d",
        "text": "Podle pořadí řádků v souboru bez kontroly klíče."
      }
    ],
    "correct_option_id": "b",
    "max_points": 2
  },
  {
    "id": "q6",
    "type": "multiple_choice",
    "question": "Máte širokou tabulku mezd, kde jsou na řádcích odvětví a ve sloupcích jednotlivá čtvrtletí plus roční průměry. Chcete ji otočit do dlouhého formátu pro graf vývoje. Na co si musíte dát pozor?",
    "options": [
      {
        "id": "a",
        "text": "Aby v tabulce zůstaly všechny sloučené buňky z původní hlavičky."
      },
      {
        "id": "b",
        "text": "Aby se všechny mzdy převedly na text s příponou Kč."
      },
      {
        "id": "c",
        "text": "Aby se do jednoho sloupce nesmíchala čtvrtletí se souhrnnými ročními sloupci a aby pár vybraných hodnot sedělo proti originálu."
      },
      {
        "id": "d",
        "text": "Aby tabulka po otočení měla méně řádků než původní široká tabulka."
      }
    ],
    "correct_option_id": "c",
    "max_points": 2
  },
  {
    "id": "q7",
    "type": "multiple_choice",
    "question": "Stáhli jste z AI soubor XLSX, který má obsahovat živé vzorce a list Poznámky k datům. Jak nejrychleji ověříte, že vzorce opravdu fungují?",
    "options": [
      {
        "id": "a",
        "text": "Kliknete na vypočtené buňky, zkontrolujete vzorec začínající znakem =, ověříte nepřítomnost chyb (#DIV/0!, #VALUE!) a zkušebně změníte jedno vstupní číslo."
      },
      {
        "id": "b",
        "text": "Přejmenujete soubor z .xlsx na .csv a otevřete ho v poznámkovém bloku."
      },
      {
        "id": "c",
        "text": "Zkontrolujete, že soubor má větší velikost než původní tabulka."
      },
      {
        "id": "d",
        "text": "Smažete list Poznámky k datům, aby nebrzdil přepočty."
      }
    ],
    "correct_option_id": "a",
    "max_points": 2
  },
  {
    "id": "q8",
    "type": "open_ended",
    "question": "Napište zadání (prompt) pro AI na sloučení dvou tabulek obyvatel obcí (rok 2024 a rok 2025) do jediné tabulky včetně kontroly. V odpovědi uveďte: jaký společný klíč má AI použít a proč (nebo v jakém datovém typu), jak má naložit s nespárovanými řádky, jaké sloupce nebo výpočty má ve výsledné tabulce vytvořit a jaké konkrétní kontroly (kontrolní součty, počty řádků, duplicity) po ní chcete vypsat. Rozsah odpovědi do 1 500 znaků.",
    "max_points": 5,
    "rubric": [
      {
        "id": "c1",
        "criterion": "Určí jednoznačný společný klíč – kód obce (ideálně uložený jako text, nikoli název obce) a vyžádá si ověření jeho jedinečnosti.",
        "points": 2,
        "partial_points": 1,
        "guidance": "Plné 2 body za uvedení kódu obce jako klíče (a textového typu nebo ověření duplicit); 1 bod pokud uvede jen obecně 'kód obce' bez kontroly jedinečnosti/typu, 0 bodů pokud spojuje podle názvu obce."
      },
      {
        "id": "c2",
        "criterion": "Řeší nespárované řádky (úplné spojení / outer join nebo výslovný požadavek vypsat obce, které v jednom z roků chybí, aby se nic tiše neztratilo).",
        "points": 1
      },
      {
        "id": "c3",
        "criterion": "Definuje konkrétní strukturu výsledku (jasné názvy sloupců s rokem a výpočet změny – absolutní i procentní, případně uložení do XLSX).",
        "points": 1
      },
      {
        "id": "c4",
        "criterion": "Požaduje konkrétní kontrolní výstup: kontrolní součty obyvatel za oba roky proti vstupním souborům a porovnání počtu řádků před a po spojení.",
        "points": 1,
        "guidance": "Neuznat jen obecnou větu 'zkontroluj výsledek' bez uvedení konkrétních kontrolních metrik."
      }
    ]
  },
  {
    "id": "q9",
    "type": "open_ended",
    "question": "AI vám vrátila graf průměrných mezd nebo inflace pro váš přehled. Co všechno na něm zkontrolujete, než ho použijete? V odpovědi uveďte: kontrolu typu grafu a řazení dat, kontrolu os a měřítka (zejména u sloupcového grafu), kontrolu čitelnosti a popisků (jednotky, čeština), ověření samotných čísel proti tabulce a uvedení zdroje a období dat. Rozsah odpovědi do 1 500 znaků.",
    "max_points": 5,
    "rubric": [
      {
        "id": "c1",
        "criterion": "Zkontroluje vhodnost typu grafu (např. čárový pro vývoj v čase, sloupcový pro srovnání kategorií) a logické řazení (chronologicky nebo podle velikosti).",
        "points": 1
      },
      {
        "id": "c2",
        "criterion": "Zkontroluje osy a měřítko – výslovně zmíní, že u sloupcového grafu musí hodnotová osa začínat na nule, aby nezkreslovala rozdíly.",
        "points": 1
      },
      {
        "id": "c3",
        "criterion": "Zkontroluje popisky, jednotky a čitelnost (jasný nadpis, uvedené jednotky jako Kč nebo %, bez překrývajících se textů a s bezchybnou češtinou).",
        "points": 1
      },
      {
        "id": "c4",
        "criterion": "Ověří konkrétní čísla v grafu (např. vybrané hodnoty, vrchol, poslední období) proti zdrojové tabulce.",
        "points": 1
      },
      {
        "id": "c5",
        "criterion": "Zkontroluje uvedení zdroje dat (např. Zdroj: ČSÚ) a časového období, kterého se graf týká.",
        "points": 1
      }
    ]
  }
]
```
