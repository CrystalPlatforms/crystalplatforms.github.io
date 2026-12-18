# Plan: Redesign wizualny landing page na bibliotece Creu

Plan realizacji PRD #97 (redesign na `@crystalplatforms/creu`) w 12 fazach.
Plik utworzony przy fazach 1–2 (issues #98, #99); kolejne fazy dopisują tutaj
status i wnioski. Decyzje trwałe i granice faz pochodzą z PRD #97.

## Fazy

| # | Faza | Zakres | Status |
|---|------|--------|--------|
| 1 | Fundament motywu + stany ładowania | Creu 1.0.2, tokeny→Tailwind, ABeeZee self-hosted, system motywów (dark default, localStorage, zero FOUC), skeleton + błąd z retry | Zaimplementowana (issue #98) — czeka na akceptację screenshotów HITL |
| 2 | Pilot: Header + Hero | AppBar z przełącznikiem motywu, Hero w Creu, cele linków bez zmian | Zaimplementowana (issue #99) — czeka na akceptację screenshotów HITL (bramka dla faz 3–11) |
| 3 | Sekcje: Features + Products Showcase | Restylizacja na komponentach Creu | Zaimplementowana (issue #100) — czeka na akceptację screenshotów HITL |
| 4 | Footer + StickyBar | Migracja szkieletu | Zaimplementowana (issue #101) — czeka na akceptację screenshotów HITL |
| 5 | SocialProof → pasek faktów | Usunięcie wymyślonych opinii (LEGAL), nowy kształt danych | Zaimplementowana (issue #101) — teksty paska do zatwierdzenia HITL |
| 6 | GoodBuy + FAQ (strona główna) | Restylizacja | Zaimplementowana (issue #101) — czeka na akceptację screenshotów HITL |
| 7 | Podstrony produktowe (8) | Podejście hybrydowe, decyzja o wspólnym layoucie przy 3+ zbiegłych | Zaimplementowana (issues #102, #103, #105) — #105 domyka GameGuide + Creu + kafelek Creu; czeka na akceptację screenshotów HITL |
| 8 | Strony informacyjne | About, Contact, FAQ, Privacy, Terms, Products, NotFound | Zaimplementowana częściowo (issue #104): Products, About, Contact, FAQ; Privacy/Terms/NotFound/przekierowania bez zmian (faza 9) — czeka na akceptację screenshotów HITL |
| 9 | Gry | PlayGame/GamePlayer — szata bez zmian logicznych | Zaimplementowana (issue #106) — NotFound po korekcie ownera: powrót do wersji z buźką (2026-12-18); czeka na akceptację screenshotów HITL |
| 10 | Hook meta stron | Per-page `<title>` + meta description | Zaimplementowana (issue #107) — czeka na przegląd tekstów meta HITL |
| 11 | OG/SEO | Globalne tagi OG/Twitter w index.html, obraz OG 1200×630 | Zaimplementowana (issue #108) — czeka na akceptację covera HITL |
| 12 | Cleanup + guard | Usunięcie helperów neonowych, keyframes, guard test | Do zrobienia |

## Pomiary wydajności — Before/After

Metodologia: Lighthouse mobile (domyślny throttling), pojedynczy przebieg,
`yarn preview` na localhost, Chrome for Testing 159.0.8154.59. Data: 2026-12-14.
„Before" = stan sprzed faz 1–2 (commit 316bf68), „After" = fundament + pilot.
Kolumna „Po fazie 11" (2026-12-18): wagi plików z `yarn build`; wiersze
Lighthouse wymagają przeglądarki (Chrome for Testing) — do pomiaru HITL.

| Metryka | Before | After | Po fazie 11 | Budżet | Ocena |
|---|---|---|---|---|---|
| Lighthouse mobile (performance) | **90** | **98** | do pomiaru (HITL) | ≥ 90 | ✅ |
| First Contentful Paint | 0,8 s | 1,7 s | do pomiaru (HITL) | — | — |
| Largest Contentful Paint | 2,4 s | 1,7 s | do pomiaru (HITL) | — | ✅ |
| Total Blocking Time | 330 ms | 130 ms | do pomiaru (HITL) | — | ✅ (mniej animacji) |
| Cumulative Layout Shift | 0 | 0 | do pomiaru (HITL) | ≤ 0,1 | ✅ |
| Speed Index | 0,9 s | 1,7 s | do pomiaru (HITL) | — | — |
| Initial JS | 452,67 kB / **112,95 kB gzip** | 465,04 kB / **117,49 kB gzip** | 414,22 kB / **118,62 kB gzip** | ≤ 200 kB gzip | ✅ |
| CSS | 46,58 kB / 7,94 kB gzip | 287,68 kB / 36,37 kB gzip (creu.css) | 263,41 kB / 33,44 kB gzip | — | ✅ (gzip niski) |
| Fonty | 0 (systemowe) | ABeeZee: 2× woff2 (36,1 kB) + 2× woff fallback (30,5 kB), self-hosted | bez zmian | ≤ 3 woff2, ≤ 200 kB | ✅ |
| content.json | 19,3 kB / 5,3 kB gzip | bez zmian | bez zmian | — | ✅ |
| Waga dist/ | ~2,0 MB | ~2,5 MB (creu.css + fonty) | ~3,4 MB (+ og-cover.png 63,6 kB) | — | — |

Uwagi:
- Initial JS +12,6 kB gzip po dodaniu komponentów Creu do bundla — daleko od budżetu.
- Wzrost FCP/SI przy spadku TBT: inline bootstrap motywu + creu.css dochodzą przed
  pierwszym malowaniem (celowo — zero FOUC); main-thread jest odciążony (mniej animacji).
- Pomiary orientacyjne (1 przebieg, localhost); powtórka pełna po fazie 11 (OG/SEO).

## Wnioski z faz 7–8 (issues #105, #104, 2026-12-17)

- **GameGuide i Creu na wspólnym layoucie (#105):** oba na `ProductPageLayout`.
  GameGuide — awaryjna ikona (IconBook, brak logotypu), panel CTA „Play Now"
  z celami z istniejących tras gier (precedent karty Wspólniaka z #102: cel
  nie jest wymyślony, pochodzi z kafelków na /products). Klawisze na kartach
  sterowania jako `Kbd` z Creu; kolorowe kafle mechanik → neutralne karty
  bordered (akcent budżetowo tylko na CTA).
- **Logotypy Creu (#105):** pobrane z repo creudocs →
  `public/images/logos/creu-logo-trans.png` / `creu-logo-light-trans.png`
  (600×600), przełączane klasami `logo-theme-*` jak ADM-CLI.
- **Strony informacyjne (#104):** Products/About/Contact w rytmie arkusza
  (`ProductSection` 01/02/…), tablice danych produktów w Products.tsx
  verbatim (guard testy pilnują hrefów i cudzysłowów). FAQ = `FAQSection`
  z nową opcją `headingLevel` (h1 na /faq, h2 na stronie głównej — kontrakt
  testowy sekcji bez zmian).
- **Contact — artefakt treści:** etykieta „IconX" przy linku do X pozostawiona
  verbatim (zasada treść 1:1 jak w EgraTor) — poprawa do osobnej decyzji
  ownera. Overlay wysyłki → `Backdrop` + `Loader` z Creu; formularz na
  `FormField`/`Input`/`Textarea`/`Alert`, endpoint i stany 1:1.
- **Obraz w hero (issue #110, poza fazami):** banner marki 600×337 w prawej
  kolumnie hero (mobile: pod treścią), warianty pod motyw
  `crs-banner-trans.png` / `crs-banner-light-trans.png` w public/images,
  przełączane klasami `logo-theme-*`; obraz dekoracyjny (nazwę czyta h1).

## Wnioski z faz 9–11 (issues #106, #107, #108, 2026-12-18)

- **Faza 9 — gry i polityki (#106):** Privacy i Terms na rytmie arkusza
  (`ProductSection` 01…09 / 01…11 — numer sekcji przeniesiony do dekoracyjnego
  indeksu), treść polityk 1:1 (w tym dynamiczna data „Last updated" bez zmian);
  treść czytelniejsza na `max-w-3xl`. **NotFound — dwie korekty ownera
  (2026-12-18, w przeglądzie HITL):** wersja na `EmptyState` odrzucona jako
  brzydka, powrót do animowanej buźki; w drugiej rundzie owner ustalił
  kompromis — buźka z animacją zostaje w oryginale (kreski `currentColor`
  podmotyw, `text-creu-fg-muted` zamiast starego indigo), a tło i przyciski
  przechodzą na Creu (strona dziedziczy bg/text z powłoki; „Refresh" bordered,
  „Back to Home" accent, h-12, na telefonie kolumna na pełną szerokość).
  Konsekwencja dla fazy 12: po tej zmianie 404 nie importuje już
  `game-effects` — plik `src/utils/game-effects.ts` nie ma użyć i może pójść
  do cleanupu razem z keyframes. PlayGame — stan „nie znaleziono gry"
  na `EmptyState` (wariant destructive, teksty 1:1); GamePlayer — `Loader` z
  Creu na stan ładowania i tło `bg-creu-bg` pod motyw; logika iframe 1:1.
  Przyciski 404/PlayGame na h-12 (48 px — cele dotykowe ≥ 44 px, WCAG 2.2 AA).
- **Faza 10 — hook meta (#107):** `usePageMeta(topic, description)` w
  `src/hooks/usePageMeta.ts` — konwencja tytułów „<temat> | CrystalPlatforms"
  (nazwa marki po rebrandzie 2026-12-14, nie „Crystal Studio" z treści issue —
  do potwierdzenia w przeglądzie HITL). Tytuły 50–60 znaków i opisy 150–160
  znaków dla wszystkich tras treściowych (404 krótszy, świadomie). Hook podpięty
  na wszystkich stronach, w tym dynamicznie (PlayGame i GameGuidePage per gra —
  póty dane gry nie doładowały, obowiązują wartości domyślne). Zero wycieków
  między trasami: cleanup przywraca stan z index.html. Domyślny opis dołączony
  statycznie w index.html (meta description).
- **Faza 11 — OG (#108):** globalne tagi OG/Twitter w index.html
  (og:title/description/url/image + wymiary + twitter:card
  summary_large_image), og:image = absolutny URL
  https://crystal-studio.dev/images/og-cover.png. Cover 1200×630, 63,6 kB
  (limit 1 MB) wygenerowany skryptem System.Drawing w stylu Creu (tło #121212,
  logo „Crystal.", wordmark CrystalPlatforms, akcent #2bc585); skrypt w
  `scripts-tmp/og-cover.ps1` (folder do usunięcia po akceptacji).
  Walidatory społecznościowe wymagają wdrożenia na produkcję — nota dla ownera
  po pushu. Pomiary Lighthouse „Po fazie 11" do wykonania przez ownera
  (w sesji brak Chrome for Testing); wagi plików z builda wpisane w tabelę.
  **Cover do akceptacji HITL PRZED commitem.**

## Wnioski z faz 1–2



- **Decyzje ownera (2026-12-15, po fazach 3–6 / issues #100–#101):** StickyBar
  usunięty całkowicie (komponent, dane, typy, testy) zamiast migracji;
  FAQSection na stronie głównej przywrócony (jak w oryginalnym szkielecie);
  stopka — kolumny Games/Apps z jedną pozycją + „See More" do /products;
  features.subheadline usunięte z treści (pole opcjonalne w typach); logo w
  headerze 2× (h-40/md:h-48); navbar sticky na desktopie; przyciski kart
  produktowych 2× md (76px, napisy bez zmian); socials w stopce w rozmiarze
  creu-icon-button--sm (jak GitHub w navbarze).
- **Korekty ownera II runda (2026-12-15):** cytat GoodBuy usunięty (treść,
  typy, guard test przerobiony na „quote nie istnieje"); przyciski kart
  produktowych niższe (48px) przy zachowanej szerokości 2×; navbar na
  desktopie sticky, ale po przescrolowaniu logo się zwija (h-0, fade) —
  zostaje sam pasek nawigacji pod sufitem.
- **Korekty ownera III runda (2026-12-15):** GoodBuy bez podtytułu; CTA
  „Get Started" zastąpione trzema przyciskami produktowymi z treści
  (`goodBuy.ctas[]`: Download umux / Download Klepai / Install ADM → strony
  produktów); showcase „Our Products" poszerzony o kafelki umux, klepai
  i ADM-CLI (podglądy z public/images); kafelek „More Coming Soon" → „See More"
  (link do /products). **Uściślenie (sama runda):** showcase zawiera WYŁĄCZNIE
  umux, klepai, ADM-CLI i See More — School's Out!, Sprint'n Survive! i ExSize
  usunięte z kafelków (strony produktów, trasy gier i games.items zostają;
  strażniki products/games/rebrand zaktualizowane).
- **Rebrand napisów (decyzja ownera, 2026-12-14, w trakcie fazy 2):** wszystkie
  napisy „Crystal Studio" → „CrystalPlatforms" (content.json, tytuł karty, 404.html,
  About/Terms/NotFound, alt logo, guardy rebrand). Domena crystal-studio.dev i logo
  PNG bez zmian; obraz logo (skrypt „Crystal") może później wymagać wersji zgodnej
  z nową nazwą.
- Creu 1.0.2: brak skryptów instalacyjnych, `yarn audit` → 0 vulnerabilities;
  peerDeps `react >=18 <20` przy React 19 w projekcie — działa (weryfikacja
  build+testy+przegląd), do rozważenia poszerzenie zakresu w creu 1.0.3.
- ThemeSwitcher (Light/Dark/System) + inline bootstrap w index.html dzielą klucz
  `creu-theme` i tę samą semantykę wartości — jedna logika motywu w trzech miejscach:
  index.html (bootstrap), useCreuTheme (stan), creu-theme.ts (helpery/testy).
- Logo PNG (jasny skrypt) słabo czytelne na motywie light — do decyzji w fazie 3
  (wersja loga na jasne tła albo ciemny chip pod logo).
- Stare sekcje (Features i dalej) renderują się na nowej bazie w starym stylu —
  oczekiwane; restylizacja od fazy 3.

## Decyzja hybrydy produktowej (punkt decyzyjny po 3. stronie — issue #102)

**Decyzja: strony zbiegły do identycznego szkieletu → faza 6 (#103) wyodrębnia
wspólny layout produktowy.** Data: 2026-12-16.

Po restylizacji ExSize, Wspólniak i ADM-CLI wszystkie trzy strony mają dokładnie
ten sam szkielet, różni się wyłącznie treść sekcji:

1. **Nagłówek produktu** — chip z ikoną (16×16, `bg-creu-surface-raised`,
   podniesienie `--creu-raise`), `<h1>` z nazwą, tagline (Text muted, max-w-2xl,
   wyśrodkowany).
2. **Karta CTA** — Card `variant="raised"` z nagłówkiem h2, opisem i przyciskami
   (`creu-button--accent` primary / `--bordered` secondary); stopka z dopiskiem
   (Note/Text) opcjonalna.
3. **Sekcje treści** — nagłówki h2 (`text-3xl sm:text-4xl`, wyśrodkowane) +
   siatki kart `variant="bordered"` (CardHeader z ikoną leading + CardBody z
   Text muted); szerokie karty zbiorcze (Key Features, What's Inside, Built With)
   z wierszami „ikona + tytuł + opis".

Różnice między stronami są wyłącznie zawartościowe (liczba i kształt sekcji,
liczba przycisków CTA 1–3, dopiski), więc wspólny layout przyjmujący
nagłówek/CTA jako propsy i sekcje jako `children` pokrywa wszystkie strony bez
wyjątków specjalnych.

**Nowe elementy szkieletu wymagające akceptacji HITL** (jedyne zmiany wobec
„treść i linki bez zmian"):
- Wspólniak dostał kartę CTA (nie miał jej w ogóle) — cel
  `https://wspolniak.com` pochodzi z kafelka na /products (openLink), nie jest
  wymyślony; jedyny nowy tekst na stronach: „Open Wspolniak" / „Your family
  space lives at wspolniak.com."
- ADM-CLI dostał ikonę w nagłówku (IconTerminal) — wcześniej nie miał ikony,
  a szkielet wymaga ikony na każdej stronie.
- Artefakty tekstów EgraTor („IconDownload EgraTor", „IconKeyboard Shortcuts",
  „Generate QR IconCode", „IconHome") pozostawione verbatim — poprawa treści
  jest poza zakresem fazy; do osobnej decyzji ownera.

**Przebudowa układu stron produktowych (decyzja ownera, 2026-12-16, po pierwszej
wersji):** owner poprosił o „kompletne inne rozmieszczenie treści" (przebieg
unslop) i o navbar, który po przescrolowaniu zostaje pod sufitem z małym logo
po lewej. Wdrożone:
- Hero stron produktowych: asymetryczny split — po lewej chip z ikoną, h1 i
  tagline, po prawej panel akcji (Card raised: nagłówek CTA, opis, przyciski
  pionowo pełnej szerokości, dopisek). EgraTor wstawia tam swój dynamiczny
  panel pobierania (`heroPanel`).
- Sekcje: nagłówki po lewej z hairline (border-b) i dekoracyjnym mono indeksem
  („01", „02", aria-hidden) — komponent `ProductSection`; koniec z pełnym
  wyśrodkowaniem.
- Akcent budżetowo: tylko przyciski primary, ikona produktu w hero i karta
  SizePass (raised); ikony treściowe → `text-creu-fg-muted`.
- Listy „ikona+tytuł+opis" wyszły z kart na tło sekcji (Key Features,
  What's Inside, Built With, Built For, Browser Features, Privacy & Safety).
- „Follow the development" (umux, klepai) — poziomy pas: treść po lewej,
  przycisk po prawej.
- Navbar: sticky na wszystkich breakpointach; po przescrolowaniu logo kurczy
  się z h-40/md:h-48 do kompaktowego h-12 (48px) po lewej (dwie korekty
  ownera: najpierw znikanie, potem „trochę większe" — finalnie h-12).
- Kontrakt testowy layoutu bez zmian: jeden h1, hrefy CTA 1:1, sekcje jako
  children, `ProductSection` z indeksem aria-hidden.

**Logotypy produktów na stronach produktowych (decyzja ownera, 2026-12-16):**
rzeczywiste loga (z repo produktów i ich stron, folder `public/images/logos/`)
w chipie nad h1 zamiast ikon Tabler; kafelki na /products bez zmian (wcześniejsza
zmiana cofnięta). Warianty pod motyw: ADM-CLI (ikon-trans / icon-light-trans)
i Creu (logo-trans / logo-light-trans) przełączane klasami `logo-theme-*`
z `data-theme`; umux i klepai mają ciemne kafelki ikon (jeden wariant),
ExSize i Wspolniak — favicony 256×256 ze swoich stron, EgraTor — logo z
prywatnego repo `egrator` (Assets/egrator-logo.png). Logotypy dekoracyjne
(alt="", aria-hidden) — nazwę czyta h1.
