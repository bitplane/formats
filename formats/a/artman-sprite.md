---
id: artman-sprite
name: "Artman sprite"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["e"]
mime_types: []
platforms: ["DOS"]
developers: ["World Domination Productions"]
first_released: "<=1996"
date_basis: "sourced limit: `BURNSTRM.E` in the archive of the game is dated 18 December 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification"]
---

# Artman sprite

A sprite of the game Artman's GoPlanes.

## How to recognise it

A byte `14` (hexadecimal) and the text `ARTMAN SPRITE FORMAT` at the start, according to a TrID definition made from 123 files. At 33 is the ending `.pal` of a colour table.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Artman's Goplanes! (DOS, closed) | the game itself |

## Documentation

- [TrID: Artman sprite format](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/e-artman.trid.xml): the first bytes

## Samples

- [Artman's Goplanes!](https://archive.org/details/msdos_Artmans_Goplanes_1997): `Artmans_Goplanes_1997.zip`, folder `Artman97/RESOURCE`, many `.E` files, for example `BALLOON.E` and `COW.E`, and the `.TMR` and `.PAL` files. They were not opened

## Original software

- Artman's Goplanes! 0.9 beta (1997), free, at the [DOS Games Archive](https://www.dosgamesarchive.com/download/artmans-goplanes)
- [Artman's Goplanes!](https://archive.org/details/msdos_Artmans_Goplanes_1997) (1997)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Not described in the sources opened here. The backgrounds of the levels have the ending `.tmr`.

## Open questions and notes

- The marks are from TrID alone. No description of the files was found.

## Sources

- Date: [Artman's Goplanes!](https://archive.org/details/msdos_Artmans_Goplanes_1997), dates of the files in `RESOURCE`
- [TrID: Artman sprite format](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/e/e-artman.trid.xml)
- [DOS Games Archive](https://www.dosgamesarchive.com/download/artmans-goplanes)
