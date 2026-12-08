# Únikovky | Bernio

Výukové únikové hry propojující fyzická QR stanoviště s mobilní aplikací. Každý tým má vlastní trasu.

První hra: ALFA – Únik z vesmírné stanice (dělení algebraických výrazů, tercie).

## Pravidla pro tvorbu příkladů

- Před tvorbou každé nové sady si najdi na internetu několik důvěryhodných ukázek pro dané téma a ročník (např. školní pracovní listy, učební materiály NPI/RVP). Všímej si, jaké situace používají, jak formulují otázky a jakou volí obtížnost.
- Pak vytvoř vlastní příklady. Nepřebírej text ani jen nevyměň čísla v cizím zadání. Slovní úlohy piš stručně a přirozeně. Příběh únikovky do nich netlač, pokud by kvůli němu situace působila strojeně.
- U generovaných úloh nastav reálné rozsahy vstupů i výsledků a hlídej jejich vzájemný poměr, jednotky a řád velikosti. Zkontroluj krajní hodnoty i několik vygenerovaných variant. Například u lajnování kontroluj spotřebu barvy na metr čáry, ne jen to, že trojčlenka vyjde.
- Neklaď dělení přímo za násobení ani násobení či další dělení přímo za dělení bez oddělujících závorek. Pořadí vždy vyznač, např. `[24 : 3] · 2` nebo `24 : (3 · 2)`. Závorky kolem samotného záporného čísla nestačí. Řetězec samotných součinů je v pořádku.

### Obtížnost únikovek pro SŠ

- Pro vyšší gymnázium je měřítkem přepracovaný [TRIANGL – Ztracená mapa](https://bernio.cz/unikovky/triangl/), zejména jeho šestipříkladová sada. I rozcvičky vyžadují víc než jeden krok: žák nejprve určí mezivýsledek nebo vztah a teprve z něj dopočítá hledanou veličinu. Nestačí opsat odpovídající stranu, dosadit do jediného vzorce ani odečíst dva zadané úhly od 180° v jediném trojúhelníku.
- U geometrie dej ke každé úloze funkční nákres. Střídej složené obrazce a kombinuj vztahy přirozeně: například úhel u průsečíku příček, obvod čtyřúhelníku přes shodnost a Pythagorovu větu nebo obsah části obrazce přes podobnost. Obtížnost má být v úvaze, ne v ošklivých číslech.
- Před nasazením projdi skutečně vygenerovanou nejkratší sadu a několik variant jako žák, včetně nákresů a řešení krok za krokem. Žádné přímé opisování nebo jednokroková úloha nesmí projít ani v krátké sadě. Pravidlo platí pro SŠ, ne pro ZŠ.

## PRIZMA – Zamčená observatoř

Rozklad mnohočlenů na součin pro 8. třídu. Lehké vytýkání a rozdíl čtverců, vytýkání ze tří členů, seskupování čtyř členů, vytýkání celé závorky, druhá mocnina součtu a rozdílu, zlomkové koeficienty a kombinované rozklady. Zadání a odbočky jsou vlastní. Inspirace pro obtížnost a typy chyb: [NPI – vytýkání](https://mojeedu.npi.cz/produkt/rozklad-mnohoclenu-na-soucin-vytykani-dum-d16871), [pracovní list ISŠ Příbram](https://isspb.cz/wp-content/uploads/Mocniny-odmocniny-v%C3%BDrazy-1.pdf#page=101) a [vzorce ZŠ Holýšov](https://www.zsholysov.cz/evt_file.php?file=3302&original=Pokyny+k+nov%C3%A9+l%C3%A1tce+-+vzorce+-sou%C4%8Din.pdf#page=1).

Kontrola generátoru: `node tests/prizma.test.cjs`.

## Generátor vlastních papírových únikovek

`generator/`: vlastní otázky, tři odpovědi a nápovědy, obrázky u otázek i opravných kartiček ze souboru, ze schránky nebo z přímého HTTPS odkazu (pokud cílový web dovolí načtení), tajenka s jedním znakem na úlohu. Trasy se losují lokálně a zůstávají stejné pro stejnou zálohu. Podporovaný je jeden start nebo okruh s různými startovními stanovišti. První strana PDF A4 má dva týmové listy k rozstřižení (startovní stanoviště, časy startu a konce, tajenka a deník průchodu včetně odboček a návratů). Pak následuje případný úvod pro hráče, klíč a vystřihovací karty. Ukládání v prohlížeči a přenositelná záloha JSON obsahují kopie obrázků; PDF je obsahuje pro tisk. Žádný obsah se neukládá na server. Staré zálohy jsou kompatibilní.

Kontrola tras a záloh: `node tests/paper-maker.test.cjs`.

## TRIANGL – Ztracená mapa

Trojúhelníky pro vyšší gymnázium podle [opakování 6A8](https://bernio.cz/6A8/opakovani-trojuhelniky.html). Všech dvanáct typů má nákres a vyžaduje práci s více částmi obrazce: úhly u průsečíku příček, shodnost v čtyřúhelníku, změnu obsahu z podobnosti, kombinace Pythagorovy věty, obou Euklidových vět a goniometrie. I nejkratší sada o 6 úlohách má vícekrokové rozcvičky; první krok není přímo hledaným výsledkem. Režimy Mobil + papír a Pouze papír používají stejné sdílené postupy, týmové listy a kartičky jako ostatní hry.

Kontrola úloh a tras: `node tests/triangl.test.cjs`.
