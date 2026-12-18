# ParaLab

[Otwórz aplikację](https://karsfu-arch.github.io/parazytologia/)

Polskojęzyczny zestaw do powtórki z parazytologii na pierwszym roku kierunku lekarskiego. Zawiera 190 pytań jednokrotnego wyboru, w tym 13 z autorskimi schematami bez skali. Każdy wariant ma osobne wyjaśnienie.

| Dział | Liczba pytań |
| --- | ---: |
| Pierwotniaki | 103 |
| Przywry | 32 |
| Tasiemce | 34 |
| Nicienie | 21 |

## Jak korzystać

* **Nauka** pozwala odsłonić uzasadnienia po wybraniu i sprawdzeniu odpowiedzi.
* **Kolokwium** umożliwia cofanie się, zmianę odpowiedzi i oznaczanie pytań flagą. Przy włączonym zegarze łączny czas wynosi minutę na pytanie. Zegar biegnie również poza kartą. Za trafną odpowiedź jest jeden punkt, za pominiętą lub błędną zero.
* **Baza pytań** pozwala filtrować treści oraz rozpocząć ćwiczenia z wyników wyszukiwania. Sam podgląd w bazie nie zmienia statystyk.
* **Postępy** obejmują odpowiedzi z sesji i historię ostatnich 20 ukończonych zestawów. Wyniki, zakładki i bieżąca sesja są przechowywane lokalnie w przeglądarce. Nie synchronizują się między urządzeniami.
* Podczas sesji klawisze 1–4 wybierają wariant, Enter zatwierdza lub przechodzi dalej, a S zapisuje pytanie.

## Zakres i źródła

Punktem wyjścia jest zestawienie wymagań i siedem prezentacji z zajęć. Zakres nicieni obejmuje Ascaris lumbricoides, Trichuris trichiura oraz Enterobius vermicularis. Materiał zawiera 34 opracowania pytań ze zdjęć, 31 adaptacji z arkuszy archiwalnych oraz 125 ćwiczeń własnych. Treść, warianty i poziom szczegółowości mogą różnić się od dawnych sprawdzianów.

Przy odpowiedziach podano odsyłacze do działów prezentacji oraz materiałów uzupełniających, w tym [CDC DPDx](https://www.cdc.gov/dpdx/), [WHO](https://www.who.int/publications/i/item/9789240110472) i [ESCCAP](https://www.esccap.org/). Zestaw służy powtórkom. Nie jest zatwierdzonym kluczem egzaminacyjnym ani poradnikiem leczenia.

## Uruchomienie

Aplikacja jest statyczna. Wystarczy otworzyć plik `index.html` razem z pozostałymi plikami w jednym katalogu. Zewnętrzne odsyłacze wymagają internetu. Font Manrope udostępniono na licencji SIL Open Font License w pliku `OFL.txt`.

Dane znajdują się w `baza.js`. Pierwszy wariant w danych jest poprawny, a kolejność w interfejsie jest losowana na początku sesji. Zachowanie stałych identyfikatorów pytań pozwala utrzymać zgodność z lokalną historią.
