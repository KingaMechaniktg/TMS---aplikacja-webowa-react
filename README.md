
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
├── api/
│   └── unsplash.js
├── docs/
│   └── screenshots/
│       ├── filtrowanie_telefon.png
│       ├── inspiracje.png
│       ├── paleta_barw.png
│       ├── szafa.png
│       ├── ubrania_do_kolor_telefon.png
│       └── zapisane_stylizacje.png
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
