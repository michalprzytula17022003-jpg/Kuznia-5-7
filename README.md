# Kowadłowa Burza | 5–7 lat

Minecraft Education • MakeCode • wersja 2.1.0

Wersja dla dzieci, które jeszcze nie czytają: bloczki z obrazkami w zakładkach **KUŹNIA** (z kowadłem) i **ZWYCIĘSTWO**. Kilof buduje arenę, miecz zaczyna grę (prawy przycisk, w powietrze).

## Jak dodać

W MakeCode: **Nowy projekt → Rozszerzenia** i wklej `https://github.com/michalprzytula17022003-jpg/kuznia-5-7`. Stary projekt trzyma starą wersję, więc zawsze zakładaj nowy.

## Sterowanie

| Co robi dziecko | Co się dzieje |
| --- | --- |
| ⛏️ kilof, prawy przycisk | Buduje arenę. Na starej arenie odnawia ją w tym samym miejscu. W trakcie rundy najpierw ją kończy. |
| 🗡️ miecz, prawy przycisk | Kapsuła, burza, kowadła, wynik. Kliki w trakcie rundy są pomijane. |
| `arena` / `graj` na czacie | To samo co kilof / miecz, zapas dla prowadzącego. |

## Pełny kod

```typescript
obrazki.start(function () {
    obrazki.narzedzia()
})
obrazki.gdyKilof(function () {
    obrazki.arena()
})
obrazki.gdyMiecz(function () {
    obrazki.kapsula()
    obrazki.burza()
    obrazki.kowadlaWolno()
    obrazki.koniec()
})
```

Bloczek 🎆 z zakładki ZWYCIĘSTWO wystrzeliwuje jedną rakietę w wybranym kolorze. W Minecrafcie nie ma rakiet w kształcie serca ani pierścienia, więc ❤️ daje wybuch iskier, a ⭕ małą kulę.

## Pakiet z fajerwerkami (raz na komputer)

`Kuznia-Fajerwerki.mcpack` ma gotowe wyrzutnie pełne kolorowych rakiet z Minecrafta (duże kule, gwiazdy, wybuchy, creeper) i podajniki z diamentami. Komendą nie da się zrobić kolorowej rakiety, dlatego są w pakiecie.

1. Pobierz `Kuznia-Fajerwerki.mcpack` z tego repozytorium i kliknij go dwa razy. Minecraft Education sam go zaimportuje.
2. W ustawieniach świata wejdź w **Pakiety zachowań** i włącz **Kowadłowa Burza: fajerwerki**.
3. Wyeksportowany potem świat ma pakiet w środku, więc na innych komputerach wystarczy sam świat.

Bez pakietu gra też działa: diamenty sypią się normalnie, a rakiety są białe. Na czacie pojawi się wtedy jedna podpowiedź.

## Co nowego w wersji 2.0

- Ładniejsza arena: mury z polerowanego czarnego kamienia z filarami i lampami, wieże z piorunochronami, fosa z lawą, posadzka w kratę i złoty środek, ogniska na placu, balkon z balustradą.
- Iskry na podłodze pokazują, gdzie za chwilę spadnie kowadło. Spadnięte kowadła znikają co sekundę.
- Muzyka w tle od kapsuły do końca gry.
- Finał: 43 wyrzutnie dookoła areny strzelają naraz, a z nieba sypie się 100 diamentów.
- Arena nie blokuje się: drugi raz w tym samym miejscu jest odnawiana, a w trakcie rundy najpierw kończy rundę.
