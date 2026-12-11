
# Dokumentacja API

W aplikacji korzystam z dwóch zewnętrznych API: Unsplash API oraz The Color API. Do pobierania danych wykorzystuję Fetch API.

## Unsplash API

API wykorzystuję w zakładce Inspiracje do pobierania zdjęć stylizacji.

Adres API: https://api.unsplash.com
Metoda: `GET`
Funkcja wysyła zapytanie do Unsplash API i przekazuje otrzymane dane do aplikacji.

- W przypadku poprawnego zapytania zwraca dane otrzymane z Unsplash.
- W przypadku niedozwolonej metody zwraca kod 405.
- W przypadku błędu wykonania zapytania zwraca kod 500.
- Kody błędów otrzymane z Unsplash są przekazywane dalej.

Poprawne odpowiedzi mogą być przechowywane w pamięci podręcznej serwera przez 300 sekund.

### Parametry zapytania

 query - outfit inspiration women classic europe - Wyszukiwana fraza 
 per_page - 30 - Liczba pobieranych zdjęć 
 orientation - portrait - Pionowa orientacja zdjęć

### Dane wykorzystywane w aplikacji

- `id` – identyfikator zdjęcia.
- `urls.small` – adres zdjęcia.
- `alt_description` – opis zdjęcia.

### Autoryzacja

Unsplash wymaga klucza Access Key. Nie umieszczam go bezpośrednio w komponencie Reacta. Podczas lokalnego uruchamiania aplikacji korzystam z proxy skonfigurowanego w `vite.config.js`. W wersji opublikowanej na Vercel korzystam z funkcji serwerowej `api/unsplash.js`. Klucz przechowywany jest w zmiennych środowiskowych.

## The Color API

API wykorzystuję w zakładce Kolorystyka do generowania palet na podstawie wybranego koloru.

Adres API: https://www.thecolorapi.com
Metoda: `GET`

### Parametry zapytania

 hex - Kod wybranego koloru bez znaku #
 mode - Rodzaj generowanej palety
 count - Liczba kolorów w palecie 

### Rodzaje palet

- monochrome – monochromatyczna
- analogic – analogiczna
- complement – dopełniająca
- analogic-complement – analogiczna dopełniająca
- triad – triadyczna

Przykładowe zapytanie:

```text
https://www.thecolorapi.com/scheme?hex=795548&mode=triad&count=3
```

### Dane wykorzystywane w aplikacji

- `colors` – lista kolorów.
- `hex.value` – kod koloru.
- `name.value` – nazwa koloru.

Do pobrania wszystkich pięciu palet wykorzystuję `Promise.all`.

The Color API nie wymaga klucza dostępowego.
