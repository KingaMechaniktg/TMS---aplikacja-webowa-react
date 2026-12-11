# Decyzje architektoniczne (ADR)

## Zapisywanie danych w localStorage

Zdecydowałam się na przechowywanie danych w localStorage zamiast tworzenia bazy danych, ponieważ aplikacja powstała przede wszystkim z myślą o korzystaniu z własnej garderoby. Na tym etapie nie potrzebowałam systemu logowania ani osobnego serwera do przechowywania danych. Dane pozostają zapisane po zamknięciu strony, ale nie są przenoszone pomiędzy urządzeniami.

## Przechowywanie wspólnych stanów w Layout

Stany wykorzystywane na różnych podstronach umieściłam w komponencie Layout. Zależało mi na tym, aby zmiany wykonane na jednej podstronie były widoczne również na pozostałych. Dane przekazuję za pomocą kontekstu Outlet. Dzięki temu, nie muszę tworzyć osobnych kopii stanu na każdej podstronie.
Nie powtarzam tego samego kodu, a zmiana wyglądu komponentu jest widoczna we wszystkich miejscach jego wykorzystania.

## Pobieranie inspiracji przez funkcję serwerową

Do pobierania inspiracji wykorzystuję proxy Vite lokalnie oraz funkcję serwerową na Vercel w opublikowanej wersji aplikacji, ponieważ jest wymagane, aby nie umieszczać klucza Unsplash API w publicznym repozytorium, a nie chciałam wymagać od każdego użytkownika posiadania własnego klucza. Użytkownik może korzystać z inspiracji bez dodatkowej konfiguracji. Muszę jednak pamiętać o limicie zapytań do Unsplash API (50 zapytań na godzinę).

## Ładowanie podstron za pomocą lazy

Do ładowania podstron wykorzystuję lazy oraz Suspense. Nie wszystkie podstrony są potrzebne od razu po uruchomieniu aplikacji, dzięki temu kod podstron może być ładowany dopiero wtedy, gdy jest potrzebny. W czasie oczekiwania wyświetlam komponent Loader.
