# Autofixer – ekran główny aplikacji kierowcy

Zadanie rekrutacyjne: React Native + Expo (SDK 58) + TypeScript. Bez backendu i logowania, dane w lokalnych plikach JSON.

## Uruchomienie (Windows + emulator Androida)

1. Node.js 20+ oraz Android Studio z uruchomionym emulatorem (AVD) i zainstalowaną aplikacją **Expo Go** (Expo CLI zainstaluje ją sam przy pierwszym starcie).
2. W folderze projektu:

   ```bash
   npm install
   npx expo start
   ```

3. W terminalu Expo naciśnij `a` – aplikacja otworzy się w emulatorze Androida.
   (Na macOS: `i` uruchamia symulator iOS.)

Sprawdzenie typów: `npx tsc --noEmit`.

## Co jest na ekranie

| Sekcja | Logika |
| --- | --- |
| Nagłówek | Data po polsku liczona z `new Date()`, powitanie z danych, awatar z inicjałami; czerwona kropka, gdy w garażu jest coś pilnego (≤ 7 dni). |
| Przełącznik aut | Kolor tła płynnie przechodzi (Reanimated `interpolateColor`), haptyka przy zmianie; zmiana auta przelicza wszystkie dane poniżej. |
| Karta stanu | Wynik 0–100 z reguł w `healthService.ts`; okrąg SVG animuje długość i kolor (czerwony → pomarańczowy → zielony), licznik „dobiega” do wyniku. Statystyki: przebieg, paliwo, rocznik, naprawy i koszt z 30 dni. |
| W warsztacie | Widoczna tylko przy aktywnej naprawie. 3 etapy (Przyjęty → Naprawa → Odbiór), bieżący pulsuje; wycena i termin odbioru. |
| Nadchodzące | Terminy generowane z JSON, sortowane po dacie, etykiety „3 dni po terminie / dziś / jutro / za 12 dni” w kolorze pilności. Zatwierdzenie: haptyka, wiersz odjeżdża, reszta się dosuwa, wynik przelicza się. Pusta lista → „Wszystko ogarnięte!”. |
| Asystent Adam (drawer) | Przycisk na dole → panel do 50% ekranu: sprężyste otwarcie, elementy wchodzą po kolei, losowa porada (inna przy każdym otwarciu), ilustracja SVG, animowany wykres kosztów z 6 miesięcy. Zamknięcie: ściągnięcie o ≥ 20% wysokości panelu, szybkie machnięcie, tap w tło lub „wstecz”. Haptyka przy otwarciu, zamknięciu i przekroczeniu progu 20%. |

## Struktura

```
App.tsx                      punkt wejścia (providery gestów i safe area)
src/
  data/                      garage.json (auta, terminy, naprawy, koszty), tips.json (porady Adama)
  models/                    typy (DTO)
  services/                  logika bez UI: wczytanie i mapowanie danych, wynik zdrowia, daty, formatowanie, haptyka
  hooks/useGarage.ts         „ViewModel” ekranu – stan + wartości wyliczane
  screens/HomeScreen.tsx     składa komponenty
  theme/theme.ts             kolory, odstępy, cienie
  components/<Nazwa>Component/<Nazwa>.tsx + <Nazwa>.styles.ts
```

## Biblioteki

`react-native-reanimated` + `react-native-worklets` (animacje na wątku UI), `react-native-gesture-handler` (gest zamykania panelu), `expo-haptics`, `react-native-svg` (okrąg, ikony, ilustracje), `react-native-safe-area-context`. Wszystkie działają w Expo Go – nie trzeba budować natywnej aplikacji.

## Dane

Terminy (`dueInDays`) i czas naprawy (`etaInHours`) są zapisane względnie i przeliczane na daty przy starcie, więc demo zawsze wygląda aktualnie. Trzy auta pokazują trzy stany: Corolla – dobry, Octavia – wymaga uwagi, Golf – krytyczny z aktywną naprawą.

Projekt powstał z pomocą narzędzi AI (zgodnie ze zgodą w treści zadania).
