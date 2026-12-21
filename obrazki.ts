/**
 * Obrazki – bloczki z obrazkami dla dzieci 5–7 lat (Kowadłowa Burza)
 * Jedna zakładka, wszystko w środku.
 */
//% color="#E8890C" weight=99 icon="\uf03e" block="Obrazki"
namespace obrazki {
    // ===== silnik gry (ukryty, bez bloczków) =====

    let srodek: Position = null
    let zywy = false

    // gdy gracz zginie, gra o tym wie
    player.onDied(function () {
        zywy = false
    })

    function p(x: number, y: number, z: number): Position {
        return positions.add(srodek, pos(x, y, z))
    }

    function wieza(x: number, z: number) {
        blocks.fill(GLOWSTONE, p(x, 0, z), p(x, 5, z), FillOperation.Replace)
        blocks.place(IRON_BLOCK, p(x, 6, z))
    }

    /**
     * Buduje Kuźnię Burzy wokół gracza
     */
    function zbudujArene() {
        srodek = player.position()
        blocks.fill(AIR, p(-21, 0, -21), p(21, 12, 21), FillOperation.Replace)
        blocks.fill(AIR, p(-21, 13, -21), p(21, 25, 21), FillOperation.Replace)
        blocks.fill(OBSIDIAN, p(-18, -1, -18), p(18, -1, 18), FillOperation.Replace)
        blocks.fill(STONE_BRICKS, p(-16, -1, -16), p(16, -1, 16), FillOperation.Replace)
        blocks.fill(GOLD_BLOCK, p(-1, -1, -1), p(1, -1, 1), FillOperation.Replace)
        blocks.fill(STONE_BRICKS, p(-17, 0, -17), p(17, 3, 17), FillOperation.Replace)
        blocks.fill(AIR, p(-16, 0, -16), p(16, 3, 16), FillOperation.Replace)
        wieza(-17, -17)
        wieza(17, -17)
        wieza(-17, 17)
        wieza(17, 17)
        blocks.fill(STONE_BRICKS, p(-2, 3, -20), p(2, 3, -18), FillOperation.Replace)
        player.execute("gamerule dofiretick false")
        player.execute("difficulty peaceful")
    }

    /**
     * Sprząta arenę, stawia szklaną kapsułę i zamyka w niej gracza
     */
    function kapsula_() {
        blocks.fill(AIR, p(-16, 0, -16), p(16, 16, 16), FillOperation.Replace)
        blocks.fill(GLASS, p(-2, 17, -2), p(2, 21, 2), FillOperation.Replace)
        blocks.fill(AIR, p(-1, 18, -1), p(1, 20, 1), FillOperation.Replace)
        player.teleport(p(0, 18, 0))
        mobs.execute(mobs.target(LOCAL_PLAYER), p(0, 4, -19), "spawnpoint @s ~ ~ ~")
        gameplay.setGameMode(SURVIVAL, mobs.target(LOCAL_PLAYER))
        player.execute("weather thunder")
    }

    /**
     * Odlicza sekundy, a pioruny biją w wieże
     */
    function odliczanie(od: number) {
        for (let i = od; i > 0; i--) {
            gameplay.title(mobs.target(LOCAL_PLAYER), "" + i, "Przygotuj się!")
            mobs.spawn(LIGHTNING_BOLT, p(-17, 7, -17))
            mobs.spawn(LIGHTNING_BOLT, p(17, 7, -17))
            mobs.spawn(LIGHTNING_BOLT, p(-17, 7, 17))
            mobs.spawn(LIGHTNING_BOLT, p(17, 7, 17))
            loops.pause(1000)
        }
        gameplay.title(mobs.target(LOCAL_PLAYER), "START!", "Uciekaj przed kowadłami!")
    }

    /**
     * Kapsuła znika, z nieba lecą kowadła; spadnięte kowadła znikają
     */
    function deszcz(sekundy: number, ile: number, fale: number) {
        blocks.fill(AIR, p(-2, 17, -2), p(2, 21, 2), FillOperation.Replace)
        player.teleport(p(0, 0, 0))
        zywy = true
        let s = 0
        while (s < sekundy && zywy) {
            for (let f = 0; f < fale; f++) {
                for (let k = 0; k < ile; k++) {
                    blocks.place(ANVIL, randpos(p(-16, 11, -16), p(16, 11, 16)))
                }
                loops.pause(1000 / fale)
            }
            blocks.fill(AIR, p(-16, 0, -16), p(16, 2, 16), FillOperation.Replace)
            s += 1
            player.execute("title @s actionbar Przetrwaj jeszcze: " + (sekundy - s) + " s")
        }
    }

    /**
     * Prawda, jeśli gracz przeżył deszcz kowadeł
     */
    function przetrwal(): boolean {
        return zywy
    }

    /**
     * Duży napis na środku ekranu
     */
    function napis(tytul: string, podpis: string) {
        gameplay.title(mobs.target(LOCAL_PLAYER), tytul, podpis)
    }

    /**
     * Wielkie fajerwerki nad areną
     */
    function fajerwerki() {
        player.execute("weather clear")
        for (let i = 0; i < 20; i++) {
            let miejsce = randpos(p(-16, 1, -16), p(16, 1, 16))
            mobs.execute(mobs.target(LOCAL_PLAYER), miejsce, "summon fireworks_rocket ~ ~ ~")
            mobs.execute(mobs.target(LOCAL_PLAYER), miejsce, "particle minecraft:totem_particle ~ ~12 ~")
            mobs.execute(mobs.target(LOCAL_PLAYER), miejsce, "playsound firework.large_blast @a ~ ~12 ~")
            loops.pause(300)
        }
    }

    /**
     * Czyste niebo i tryb kreatywny
     */
    function koniec_() {
        player.execute("weather clear")
        gameplay.setGameMode(CREATIVE, mobs.target(LOCAL_PLAYER))
    }

    // ===== bloczki z obrazkami =====
    let trwa = false

    /**
     * Daje kilof (budowanie) i miecz (gra)
     */
    //% block="🎒 narzędzia"
    export function narzedzia() {
        player.execute("give @s iron_pickaxe")
        player.execute("give @s diamond_sword")
    }

    /**
     * Gdy użyjesz żelaznego kilofa
     */
    //% block="⛏️ kilof"
    export function gdyKilof(handler: () => void) {
        player.onItemInteracted(IRON_PICKAXE, function () {
            if (trwa) return
            trwa = true
            handler()
            trwa = false
        })
    }

    /**
     * Gdy użyjesz diamentowego miecza
     */
    //% block="🗡️ miecz"
    export function gdyMiecz(handler: () => void) {
        player.onItemInteracted(DIAMOND_SWORD, function () {
            if (trwa) return
            trwa = true
            handler()
            trwa = false
        })
    }

    //% block="🏟️ arena"
    export function arena() {
        zbudujArene()
    }

    //% block="🔮 kapsuła"
    export function kapsula() {
        kapsula_()
    }

    //% block="⚡ burza"
    export function burza() {
        odliczanie(5)
    }

    //% block="🔨 kowadła 🐢"
    export function kowadlaWolno() {
        deszcz(20, 4, 1)
    }

    //% block="🔨 kowadła 🐇"
    export function kowadlaSzybko() {
        deszcz(30, 8, 2)
    }

    /**
     * Wygrana: napis i fajerwerki. Przegrana: napis.
     */
    //% block="🎆 koniec"
    export function koniec() {
        if (przetrwal()) {
            napis("BRAWO!", "")
            zwyciestwo.pokaz()
        } else {
            napis("JESZCZE RAZ!", "")
        }
        koniec_()
    }
}
