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
| 7 | Podstrony produktowe (8) | Podejście hybrydowe, decyzja o wspólnym layoucie przy 3+ zbiegłych | Do zrobienia |
| 8 | Strony informacyjne | About, Contact, FAQ, Privacy, Terms, Products, NotFound | Do zrobienia |
| 9 | Gry | PlayGame/GamePlayer — szata bez zmian logicznych | Do zrobienia |
| 10 | Hook meta stron | Per-page `<title>` + meta description | Do zrobienia |
| 11 | OG/SEO | Globalne tagi OG/Twitter w index.html, obraz OG 1200×630 | Do zrobienia |
| 12 | Cleanup + guard | Usunięcie helperów neonowych, keyframes, guard test | Do zrobienia |

## Pomiary wydajności — Before/After

Metodologia: Lighthouse mobile (domyślny throttling), pojedynczy przebieg,
`yarn preview` na localhost, Chrome for Testing 159.0.8154.59. Data: 2026-12-14.
„Before" = stan sprzed faz 1–2 (commit 316bf68), „After" = fundament + pilot.

| Metryka | Before | After | Budżet | Ocena |
|---|---|---|---|---|
| Lighthouse mobile (performance) | **90** | **98** | ≥ 90 | ✅ |
| First Contentful Paint | 0,8 s | 1,7 s | — | — |
| Largest Contentful Paint | 2,4 s | 1,7 s | — | ✅ |
| Total Blocking Time | 330 ms | 130 ms | — | ✅ (mniej animacji) |
| Cumulative Layout Shift | 0 | 0 | ≤ 0,1 | ✅ |
| Speed Index | 0,9 s | 1,7 s | — | — |
| Initial JS | 452,67 kB / **112,95 kB gzip** | 465,04 kB / **117,49 kB gzip** | ≤ 200 kB gzip | ✅ |
| CSS | 46,58 kB / 7,94 kB gzip | 287,68 kB / 36,37 kB gzip (creu.css) | — | ✅ (gzip niski) |
| Fonty | 0 (systemowe) | ABeeZee: 2× woff2 (36,1 kB) + 2× woff fallback (30,5 kB), self-hosted | ≤ 3 woff2, ≤ 200 kB | ✅ |
| content.json | 19,3 kB / 5,3 kB gzip | bez zmian | — | ✅ |
| Waga dist/ | ~2,0 MB | ~2,5 MB (creu.css + fonty) | — | — |

Uwagi:
- Initial JS +12,6 kB gzip po dodaniu komponentów Creu do bundla — daleko od budżetu.
- Wzrost FCP/SI przy spadku TBT: inline bootstrap motywu + creu.css dochodzą przed
  pierwszym malowaniem (celowo — zero FOUC); main-thread jest odciążony (mniej animacji).
- Pomiary orientacyjne (1 przebieg, localhost); powtórka pełna po fazie 11 (OG/SEO).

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
