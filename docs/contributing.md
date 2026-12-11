# Rozbudowa aplikacji

Poniżej opisałam, w jaki sposób można rozbudować aplikację o kolejne funkcjonalności.

## Dodawanie nowej podstrony

1. W folderze `src/Files` należy utworzyć nowy komponent, np. `Statystyki.jsx`.

```jsx
function Statystyki() {
    return <h2>Statystyki garderoby</h2>;
}

export default Statystyki;
```

2. W pliku `main.jsx` należy zaimportować komponent.

```jsx
const Statystyki = lazy(() => import("./Files/Statystyki.jsx"));
```

3. Do tablicy children w konfiguracji routingu należy dodać nową ścieżkę.

```jsx
{
    path: "/statystyki",
    element: <Statystyki />
}
```

4. Jeżeli podstrona ma być dostępna z głównego menu, należy dodać odpowiedni NavLink w komponencie `Menu.jsx`.

```jsx
<NavLink to="/statystyki">Statystyki</NavLink>
```

5. Style nowej podstrony można umieścić w pliku `index.css`.

## Korzystanie z danych garderoby

Jeżeli nowa podstrona potrzebuje dostępu do listy ubrań, można skorzystać z danych przekazywanych przez Outlet.

```jsx
import { useOutletContext } from "react-router";

function Statystyki() {
    const { listaUbran } = useOutletContext();
    [...]
```

## Dodawanie nowych danych do localStorage

Jeżeli nowa funkcjonalność wymaga zapisywania danych, można wykorzystać istniejący hook `useLocalStorage`.

```jsx
const [notatki, setNotatki] =
    useLocalStorage("notatki", []);
```

Jeżeli dane mają być dostępne na kilku podstronach, stan należy umieścić w komponencie Layout i przekazać go przez kontekst Outlet.

## Sprawdzenie zmian

Po dodaniu funkcjonalności należy:

- Sprawdzić jej działanie na komputerze i telefonie.
- Sprawdzić zachowanie aplikacji po odświeżeniu strony.
- Sprawdzić, czy nie pojawiają się błędy w konsoli.
- Uruchomić `npm run build`.
- Uzupełnić dokumentację.
- Wysłać zmiany do repozytorium na GitHubie.

Po wysłaniu zmian Vercel automatycznie opublikuje nową wersję aplikacji.
