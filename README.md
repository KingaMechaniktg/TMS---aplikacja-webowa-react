
# TMS – Tanio, modnie i stylowo

TMS to aplikacja internetowa, którą stworzyłam, aby ułatwić sobie codzienny dobór ubrań. Aplikacja pozwala na przeglądanie własnej garderoby, tworzenie stylizacji, szukanie inspiracji oraz dobieranie ubrań pod względem kolorystycznym.

Aplikacja jest dostępna pod adresem: https://tms-aplikacja-webowa-react.vercel.app/

Nie trzeba niczego instalować ani posiadać własnego klucza API.

## Funkcjonalności

### Szafa
- Przeglądanie ubrań z podziałem na kategorie.
- Wybieranie ubrań do stylizacji.
- Wyszukiwanie ubrań po nazwie.
- Filtrowanie według kategorii, koloru i sezonu.
- Edytowanie informacji o ubraniach.

### Myślę
- Tworzenie stylizacji z wcześniej wybranych ubrań.
- Przełączanie pomiędzy ubraniami.
- Zapisywanie gotowych stylizacji do ulubionych.
- Czyszczenie listy wybranych ubrań.

### Ulubione
- Przeglądanie zapisanych stylizacji.
- Przeglądanie zapisanych inspiracji.
- Usuwanie elementów z ulubionych.

### Inspiracje
- Pobieranie zdjęć stylizacji z Unsplash API.
- Dodawanie zdjęć do ulubionych.

### Kolorystyka
- Wybieranie dowolnego koloru.
- Generowanie pięciu rodzajów palet kolorystycznych za pomocą The Color API.

### Znajdź połączenie
- Wyświetlanie ubrań pasujących do wybranego koloru.
- Tworzenie stylizacji z dopasowanych kolorystycznie ubrań.

Dane użytkownika zapisywane są w `localStorage`, dzięki czemu nie znikają po odświeżeniu strony. Aplikacja jest również dostosowana do różnych rozmiarów ekranu.


## Zrzuty ekranu

### Szafa

![Widok szafy](docs/screenshots/szafa.png)

### Inspiracje

![Inspiracje pobrane z Unsplash API](docs/screenshots/inspiracje.png)

### Kolorystyka

![Palety kolorystyczne](docs/screenshots/paleta_barw.png)

### Zapisane stylizacje

![Zapisane stylizacje](docs/screenshots/zapisane_stylizacje.png)

### Wersja mobilna

Aplikacja dostosowuje się do różnych rozmiarów ekranu. Poniżej znajdują się przykłady jej działania na telefonie.

#### Filtrowanie ubrań

![Filtrowanie ubrań na telefonie](docs/screenshots/filtrowanie_telefon.png)

#### Znajdź połączenie

![Dobieranie ubrań do koloru na telefonie](docs/screenshots/ubrania_do_kolor_telefon.png)


## Wykorzystane technologie

- **React** – wykorzystałam go do tworzenia komponentów i zarządzania stanem aplikacji.
- **React Router** – pozwolił mi stworzyć kilka podstron bez konieczności przeładowywania całej strony.
- **Vite** – wykorzystałam go do uruchamiania projektu oraz konfiguracji proxy do Unsplash API.
- **JavaScript i JSX** – wykorzystałam je do napisania logiki i komponentów aplikacji.
- **CSS** – odpowiada za wygląd aplikacji, animacje i responsywność.
- **localStorage** – wybrałam ten sposób zapisywania danych, ponieważ aplikacja nie posiada bazy danych ani systemu logowania.
- **Fetch API** – wykorzystałam do pobierania danych z zewnętrznych API.
- **Vercel** – publikacja aplikacji w internecie i obsługa zapytań do Unsplash API.

## Wykorzystane API

- [Unsplash API](https://unsplash.com/developers) – pobieranie inspiracji modowych.
- [The Color API](https://www.thecolorapi.com/) – generowanie połączeń kolorystycznych.

## Instalacja i uruchomienie

Poniższa instrukcja jest przeznaczona dla osób, które chcą uruchomić projekt lokalnie na swoim komputerze.

Do uruchomienia projektu potrzebne są Node.js, npm oraz klucz dostępowy do Unsplash API.

### 1. Pobranie projektu

```bash
git clone https://github.com/KingaMechaniktg/TMS---aplikacja-webowa-react
```

Następnie należy przejść do folderu pobranego projektu.

### 2. Instalacja zależności

```bash
npm install
```

### 3. Konfiguracja API

Aby korzystać z zakładki Inspiracje, należy posiadać własny klucz Access Key do Unsplash API. Klucz można uzyskać na stronie https://unsplash.com/developers.

W głównym folderze projektu, obok pliku `package.json`, należy stworzyć plik `.env.local` i umieścić w nim:

```env
UNSPLASH_ACCESS_KEY=twoj_klucz_api
```

Klucz nie znajduje się bezpośrednio w kodzie aplikacji. Jest odczytywany w pliku `vite.config.js` i przekazywany przez proxy.

Pliku `.env.local` nie należy dodawać do repozytorium.

The Color API nie wymaga klucza.

### 4. Uruchomienie projektu

```bash
npm run dev
```

Po uruchomieniu należy otworzyć adres wyświetlony w terminalu, najczęściej http://localhost:5173.

Proxy do Unsplash zostało skonfigurowane na potrzeby lokalnego uruchamiania projektu. W wersji opublikowanej na Vercel pobieraniem inspiracji zajmuje się funkcja serwerowa.

## Routing

Do nawigacji pomiędzy podstronami wykorzystałam React Router.

| Ścieżka | Podstrona |
|---|---|
| `/` | Szafa |
| `/szafa/mysle` | Tworzenie stylizacji z szafy |
| `/szafa/filtry` | Filtrowanie ubrań |
| `/szafa/edytuj/:id` | Edycja ubrania |
| `/ulubione` | Przekierowanie do ulubionych stylizacji |
| `/ulubione/moje_ulubione` | Ulubione stylizacje |
| `/ulubione/inspiracje_ulubione` | Ulubione inspiracje |
| `/inspiracje` | Inspiracje |
| `/polaczenia_kolorystyczne` | Kolorystyka |
| `/znajdz_polaczenie` | Znajdź połączenie |
| `/znajdz_polaczenie/mysle` | Tworzenie stylizacji z dopasowanych ubrań |


Komponent `Mysle.jsx` wykorzystuję w dwóch miejscach. Zamiast tworzyć dwa osobne komponenty, przekazuję do niego parametr `zrodlo`, który określa, z której listy ubrań ma korzystać.

## Struktura projektu

```text
projekt_koncowy/
├── .storybook/
|   ├── main.js
│   └── preview.jsx
├── api/
│   └── unsplash.js
├── docs/
│   └── screenshots/
│   |   ├── filtrowanie_telefon.png
│   |   ├── inspiracje.png
│   |   ├── paleta_barw.png
│   |   ├── szafa.png
│   |   ├── ubrania_do_kolor_telefon.png
│   |   └── zapisane_stylizacje.png
│   ├── adr.md
│   ├── api.md
│   ├── prezentacja.mp4
│   └── development.md
├── public/
│   └── images/
├── src/
│   ├── Components/
│   │   ├── ErrorBoundary.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── KartaUbrania.jsx
│   │   ├── Layout.jsx
│   │   ├── Loader.jsx
│   │   ├── Menu.jsx
│   │   ├── MenuUlubione.jsx
│   │   └── UbraniaZKategorii.jsx
│   ├── Files/
│   │   ├── EdytujUbranie.jsx
│   │   ├── Error.jsx
│   │   ├── FiltrowanieSzafy.jsx
│   │   ├── Inspiracje.jsx
│   │   ├── InspiracjeUlubione.jsx
│   │   ├── MojeUlubione.jsx
│   │   ├── Mysle.jsx
│   │   ├── PolaczUbrania.jsx
│   │   ├── PoloczeniaKolorystyczne.jsx
│   │   ├── Szafa.jsx
│   │   └── ubrania.js
│   ├── Hooks/
│   │   └── useLocalStorage.js
│   ├── stories/
|   |   ├── ErrorBoundary.stories.jsx
|   |   ├── Footer.stories.jsx
|   |   ├── Header.stories.jsx
|   |   ├── KartaUbrania.stories.jsx
|   |   └── Loader.stories.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── vercel.json
└── vite.config.js
```

- `Components` – komponenty wykorzystywane w różnych częściach aplikacji.
- `Files` – poszczególne podstrony oraz początkowa lista ubrań.
- `Hooks` – folder zawierający mój własny hook `useLocalStorage`.
- `public/images` – zdjęcia ubrań.
- `main.jsx` – uruchamianie aplikacji i konfiguracja routingu.
- `index.css` – style całej aplikacji.
- `vite.config.js` – konfiguracja Vite oraz proxy.
- `package.json` – zależności projektu i dostępne polecenia.
- `api/` – funkcja odpowiedzialna za pobieranie inspiracji na serwerze.
- `vercel.json` – konfiguracja przekierowań na Vercel.
- `docs/screenshots` – zrzuty ekranu przedstawiające działanie aplikacji.

## Wdrożenie aplikacji

Aplikację opublikowałam na Vercel i połączyłam z repozytorium na GitHubie. Dzięki temu po wysłaniu zmian na GitHuba aplikacja może automatycznie się aktualizować.

Podczas publikacji musiałam rozwiązać problem z pobieraniem inspiracji. Lokalnie korzystałam z proxy skonfigurowanego w Vite, które nie działa w ten sam sposób po opublikowaniu aplikacji.

Utworzyłam więc funkcję serwerową w pliku `api/unsplash.js`, która odpowiada za pobieranie zdjęć. Klucz API zapisałam w zmiennych środowiskowych na Vercel, dzięki czemu nie znajduje się on w publicznym repozytorium.

Dodałam również plik `vercel.json`, w którym skonfigurowałam przekierowania potrzebne do działania API i routingu.


## Ograniczenia aplikacji

- Dane zapisywane są w localStorage, dlatego nie są przenoszone pomiędzy urządzeniami i przeglądarkami.
- Aplikacja posiada początkową listę ubrań. Można edytować informacje o ubraniach, ale nie można jeszcze dodawać własnych zdjęć ani usuwać ubrań z garderoby.
- Pobieranie inspiracji i generowanie palet kolorystycznych wymaga połączenia z Internetem.
- Liczba zapytań do Unsplash API jest ograniczona przez dostawcę API.


## Problemy napotkane podczas tworzenia aplikacji

### Zapisywanie danych

Jednym z problemów było zapisywanie danych tak, aby nie znikały po odświeżeniu strony, a jednocześnie można było z nich korzystać na różnych podstronach. Zdecydowałam się na stworzenie własnego hooka `useLocalStorage`. Wspólne stany umieściłam w komponencie `Layout`, a do pozostałych podstron przekazuję je za pomocą kontekstu Outlet.

### Tworzenie stylizacji

Przy tworzeniu stylizacji pojawiały się błędy, gdy np. użytkownik wybrał spodnie i koszulkę, ale nie wybrał żadnej bluzy. Musiałam uwzględnić różne możliwości wyboru ubrań. Podzieliłam je na trzy grupy i sprawdzam, które z nich nie są puste. Do przełączania pomiędzy ubraniami wykorzystałam operator modulo, dzięki któremu po ostatnim ubraniu ponownie wyświetla się pierwsze.

### Edycja ubrań

Sama zmiana danych ubrania w szafie nie wystarczała, ponieważ ubranie mogło być już zapisane w ulubionych stylizacjach lub znajdować się na liście wybranych ubrań. Z tego powodu przy zapisywaniu zmian wyszukuję ubranie po jego id i aktualizuję je również w pozostałych listach.

### Responsywność

Sporo czasu zajęło mi dopasowanie wyglądu aplikacji do różnych rozmiarów ekranu. Jednym z problemów było przewijanie całej strony na komputerze, mimo że chciałam przewijać tylko listę ubrań. Musiałam zmienić sposób ustawiania wysokości poszczególnych elementów oraz wykorzystałam Flexbox.

### Publikacja aplikacji

Przy publikowaniu aplikacji musiałam znaleźć sposób na pobieranie inspiracji bez udostępniania klucza API na GitHubie. Samo proxy w Vite nie wystarczało do działania aplikacji na serwerze. Ostatecznie zdecydowałam się na wykorzystanie funkcji serwerowej na Vercel. Dokładniej opisałam to w sekcji dotyczącej wdrożenia aplikacji.



## Plany dalszego rozwoju

W przyszłości chciałabym rozbudować aplikację o:

- Dodawanie własnych ubrań i ich zdjęć.
- Usuwanie ubrań z garderoby.
- Automatyczne proponowanie stylizacji.
- Możliwość korzystania z tej samej garderoby na różnych urządzeniach.
- Rozbudowanie wyszukiwania inspiracji.



## Schemat komponentów

```mermaid
graph TD
    A[main.jsx] --> B[Layout]

    B --> C[Header]
    B --> D[Menu]
    B --> E[Footer]
    B --> F[ErrorBoundary]
    B -.-> H[useLocalStorage]

    F --> G[Suspense]
    G --> I[Outlet]
    G -.-> J[Loader]

    I --> K[Szafa]
    I --> L[FiltrowanieSzafy]
    I --> M[EdytujUbranie]

    I --> N[Mysle]
    I --> O[MojeUlubione]
    I --> P[InspiracjeUlubione]
    I --> R[Inspiracje]
    I --> S[PoloczeniaKolorystyczne]
    I --> T[PolaczUbrania]

    K --> U[UbraniaZKategorii]
    U --> W[KartaUbrania]
    L --> W
    T --> W

    O --> X[MenuUlubione]
    P --> X
```

Głównym komponentem aplikacji jest `Layout`. Zawiera nagłówek, nawigację, stopkę oraz Outlet, w którym wyświetlane są poszczególne podstrony.

W komponencie `Layout` przechowuję również dane, z których korzystam na różnych podstronach. Do ich zapisywania wykorzystuję własny hook `useLocalStorage`.

Niektóre komponenty, np. `KartaUbrania`, wykorzystuję w kilku miejscach.


## Najważniejsze komponenty

### Layout.jsx

W tym komponencie umieściłam elementy wspólne dla wszystkich podstron oraz dane, z których korzystam w różnych częściach aplikacji. Dzięki Outlet nie muszę na każdej podstronie osobno dodawać nagłówka, menu i stopki.

### KartaUbrania.jsx

Komponent odpowiada za wyświetlanie pojedynczego ubrania oraz jego zaznaczanie i odznaczanie. Korzystam z niego w szafie, podczas filtrowania oraz dobierania ubrań do koloru.

### UbraniaZKategorii.jsx

Komponent wyświetla ubrania należące do jednej kategorii. Filtruje listę ubrań i dla każdego pasującego elementu wyświetla komponent KartaUbrania.


### Mysle.jsx

Odpowiada za tworzenie stylizacji z wcześniej wybranych ubrań. W zależności od przekazanego parametru zrodlo korzysta z ubrań wybranych w szafie lub podczas dobierania kolorów.

### Loader.jsx

Komponent wyświetlający animację ładowania. Wykorzystuję go podczas pobierania danych oraz ładowania podstron.


### ErrorBoundary.jsx

Komponent klasowy, który przechwytuje błędy pojawiające się podczas renderowania komponentów znajdujących się wewnątrz niego. Zamiast pustej strony użytkownik otrzymuje komunikat o błędzie i możliwość odświeżenia aplikacji.

### useLocalStorage.js

Mój własny hook, który łączy przechowywanie stanu za pomocą useState z zapisywaniem danych w localStorage. Dzięki niemu nie muszę osobno pisać kodu odpowiedzialnego za odczytywanie i zapisywanie każdej listy.


## Dodatkowa dokumentacja

- [Dokumentacja API](docs/api.md)
- [Decyzje architektoniczne (ADR)](docs/adr.md)
- [Instrukcja rozbudowy aplikacji](docs/development.md)

## Prezentacja aplikacji

[Nagranie przedstawiające działanie aplikacji](docs/prezentacja.mp4)


## Dokumentacja komponentów – Storybook

Do dokumentacji komponentów wykorzystałam Storybook. Pozwala on wyświetlać i sprawdzać działanie poszczególnych komponentów bez uruchamiania całej aplikacji.

Udokumentowane komponenty:

- Header
- Footer
- Loader
- KartaUbrania – wariant zaznaczony i niezaznaczony.
- ErrorBoundary – poprawne działanie oraz wystąpienie błędu.

### Uruchomienie Storybooka

Po zainstalowaniu zależności należy wykonać polecenie:

```bash
npm run storybook
```

Storybook będzie dostępny pod adresem http://localhost:6006.
