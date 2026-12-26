---
id: kon-mei-tiles
name: "Kon-Mei tile layouts"
also_known_as: ["KON-MEI tiles arrangement", "KON-MEI tile pattern"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["kon", "pat"]
mime_types: []
platforms: ["Windows"]
developers: ["J. Saitoh"]
first_released: "<=1995"
date_basis: "sourced limit: the dates of the files in the archived copy"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: []
---

# Kon-Mei tile layouts

Files of Kon-Mei, a solitaire game with Mahjongg tiles for Windows 3. A `.pat` file says where the tiles lie in three dimensions, a `.kon` file which tile lies where. They hold no pictures: the pictures of the tiles are elsewhere in the game.

## How to recognise it

A `.kon` file starts with `MON` and a zero byte and has 1053 bytes. A `.pat` file starts with `PAT` and a zero byte and has 909 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Kon-Mei (Windows, closed) | the game itself |

## Documentation

No description was found.

- TrID's definitions of [`.kon`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kon-km.trid.xml) and [`.pat`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pat-km.trid.xml)

## Samples

In the game below.

## Original software

- [Kon-Mei](https://archive.org/details/KonMei_1020) (1995) at the Internet Archive

Its data files were opened for this page. The game was not run.

## Related formats

None known.

## Technical specification

Worked out from all 5 `.pat` files and 8 of the `.kon` files, and checked on them with a script. Numbers have two bytes, the low byte first.

Both kinds have the same header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `MON` or `PAT`, 0 |
| 4 | 19 | name, such as `DRAGON` |
| 23 | 20 | name of the author |
| 43 | 2 | sum of all numbers that follow, without the part above 65535 |

**`.pat`**: the x of 144 places, then the y of the 144 places, then the z of the 144 places. No two tiles have the same place.

**`.kon`**: 72 pairs of tiles, with seven numbers for each: the kind of tile, 0 to 35, then x, y and z of the first tile and x, y and z of the second. Each of the 36 kinds comes in two pairs, so there are four tiles of it. The places are those of a `.pat` file: `DRAGON` uses the ones of `KON001.PAT`, and `KYOUTO` the ones of `KON003.PAT`.

## Open questions and notes

- What the numbers of the tiles mean
- Where the game keeps the pictures of the tiles

## Sources

- Date: [Kon-Mei](https://archive.org/details/KonMei_1020)
- [Kon-Mei](https://archive.org/details/KonMei_1020), for the files
- [`.kon`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kon-km.trid.xml)
- [`.pat`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pat-km.trid.xml)
