// Kowadłowa Burza 5–7 | 2.0.0 | Minecraft Education
/**
 * Zwycięstwo – prawdziwe fajerwerki z Minecrafta i diamenty (obrazki dla 5–7 lat)
 * Kolorowe rakiety są w pakiecie Kuznia-Fajerwerki. W Minecrafcie nie ma rakiet w kształcie serca
 * ani pierścienia, więc ❤️ to wybuch iskier, a ⭕ to mała kula.
 */
enum KsztaltFajerwerku {
    //% block="⚪"
    Kula = 0,
    //% block="⭕"
    Pierscien = 1,
    //% block="⭐"
    Gwiazda = 2,
    //% block="❤️"
    Serce = 3
}

enum KolorFajerwerku {
    //% block="🔴"
    Czerwony = 0,
    //% block="🟠"
    Pomaranczowy = 1,
    //% block="🟡"
    Zloty = 2,
    //% block="🟢"
    Zielony = 3,
    //% block="🔵"
    Niebieski = 4,
    //% block="🟣"
    Fioletowy = 5,
    //% block="⚪"
    Bialy = 6
}

//% color="#C2185B" weight=98 icon="\uf091" block="Zwycięstwo"
namespace zwyciestwo {
    //% block="🎆 $ksztalt $kolor"
    export function fajerwerk(ksztalt: KsztaltFajerwerku, kolor: KolorFajerwerku) {
        obrazki._rakieta(ksztalt, kolor)
    }

    //% block="🎆🎆🎆 fajerwerki"
    export function wielkieFajerwerki() {
        obrazki._final(true, false)
    }

    //% block="💎 diamenty"
    export function deszczDiamentow() {
        obrazki._final(false, true)
    }

    //% block="🏆 zwycięstwo"
    export function pokaz() {
        obrazki._final(true, true)
    }
}
