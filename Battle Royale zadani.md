# Battle Royale – zadání (zjednodušené)

**Cíl:** procvičit třídy, dědičnost a polymorfismus v TypeScriptu. Program odehraje bitvu sám a na konci ukáže, kdo vyhrál. Když pořád vyhrává stejný typ bojovníka, je potřeba hru vybalancovat.

---

## 1. Enemy (abstraktní předek všech)

```ts
const combatants: Enemy[] = [/* různí potomci */];
```

| Co | Popis |
|---|---|
| `protected currentHp`, `protected maxHp` | aktuální a maximální HP |
| `get hp(): number` | vrátí aktuální HP |
| `get maxHp(): number` | vrátí max HP |
| `get isAlive(): boolean` | živý = HP > 0 |
| `receiveDamage(amount: number): void` | přijme poškození |
| `pickOpponent(combatants: Enemy[]): Enemy \| null` | náhodný živý soupeř |
| `attack(opponent: Enemy): void` | útok (každý potomek jinak) |
| `toString(): string` | řádek s typem, HP a stavem |

---

## 2. Potomci

### Fighter (dědí z Enemy)
- má `name: string`, které se ukáže v `toString()`
- silnější útok než základní Enemy

### Knight (dědí z Fighter)
- brnění: sníží každé přijaté poškození o pevné číslo (např. −2, minimálně 0), řeší se v `receiveDamage`
- slabší útok než Fighter

### Sorcerer (dědí z Enemy)
- má `mana` a `maxMana`
- s manou: velmi silný útok, který manu spotřebuje
- bez many: slabý útok
- manu ukazuje v `toString()`

### Beast (dědí z Enemy)
- při útoku má šanci soupeře **paralyzovat**, takže ten v tomto kole neútočí
- potřebuješ `isParalyzed: boolean` a `removeParalyzed(): void` (zruší paralýzu na začátku kola)
- ❓ Kam to patří: do Enemy, nebo jen do některých potomků?

---

## 3. Simulace (index.ts nebo třída BattleSimulator)

Pole `combatants` naplň různými bojovníky.

**Každé kolo:**
1. Projdi všechny bojovníky.
2. Kdo je živý a není paralyzovaný → `pickOpponent()` → `attack()`.
3. Paralyzovaný v tomto kole neútočí, paralýza se zruší na začátku dalšího kola.
4. Každý útok vypíše: kdo na koho útočí, kolik poškození dal a případné efekty (paralýza, silné kouzlo…).

**Konec kola:**
- vypiš stav všech: `console.log(combatants.map(c => c.toString()).join("\n"))`
- spočítej, kolik jich žije

**Konec hry:** zůstane jeden živý (vítěz), nebo vlastní podmínka (např. max. počet kol).

---

## 4. pickOpponent

- náhodně vybírá index, dokud nenajde živého soupeře
- (podle tebe) nevybere sám sebe
- vrátí soupeře, nebo `null`, když není koho napadnout

❓ **Může postava útočit sama na sebe?** Když ano, co to udělá s balancem? Když ne, jak to ošetříš v `pickOpponent`?

---

## 5. Bonusy (volitelné)

- **Iniciativa:** každý má rychlost, na začátku kola seřaď kopii pole podle ní.
- **Berserker:** pamatuje si posledního soupeře a útočí na něj, dokud žije, pak si vybere nového.
- **Assassin:** malá rána, ale zanechá „krvácení“ (poškození několik kol). Promysli, kde to evidovat: u cíle (pole efektů), nebo ve zvláštní třídě.
