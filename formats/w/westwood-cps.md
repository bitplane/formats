---
id: westwood-cps
name: "Westwood CPS"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["cps", "cmp"]
mime_types: []
platforms: ["DOS", "Windows", "Amiga"]
developers: ["Westwood Studios"]
first_released: "1991"
date_basis: "estimate, with a sourced limit of <=1991"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples"]
---

# Westwood CPS

Pictures that fill a screen of 320 × 200 pixels, from games by Westwood Studios such as Eye of the Beholder, Dune II and Command & Conquer. Some hold a sheet of small figures instead of a scene.

## How to recognise it

There is no signature. The first two bytes give the size of the file. The two after them, from 0 to 4, tell how it is packed, and the unpacked size is 64,000 on the PC.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| `.cmp` | An older kind for A Nightmare on Elm Street and DragonStrike: 16 or 256 colours, with a shorter header and no palette | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_CMP_Format) |
| `.cps`, PC | 256 colours | [ModdingWiki](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format) |
| `.cps`, Amiga | 32 colours; can have up to four palettes | as above |

## What opens it

No open reader was found.

## Documentation

- [ModdingWiki: Westwood CPS Format](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format)
- [ModdingWiki: Westwood CMP Format](https://moddingwiki.shikadi.net/wiki/Westwood_CMP_Format)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [Westwood SHP](../w/westwood-shp.md): small moving figures. Lands of Lore packs them in a CPS file
- [Westwood WSA](../w/westwood-wsa.md): animations from the same games

## Technical specification

From the ModdingWiki. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | size of the file, in most kinds without these two bytes |
| 2 | 2 | packing: 0 none, 1 and 2 LZW with 12 or 14 bits, 3 run lengths, 4 LCW, Westwood's own method |
| 4 | 4 | unpacked size |
| 8 | 2 | size of the palette, or 0 |
| 10 | | palette, then the packed picture |

On the PC there is one byte per pixel. On the Amiga there are five bit planes of 8,000 bytes. Without a palette in the file, the colours come from another file of the game.

## Open questions and notes

- The date is that of Eye of the Beholder, the oldest game that the ModdingWiki names for `.cps`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Eye_of_the_Beholder_(video_game)>
- [ModdingWiki: Westwood CPS Format](https://moddingwiki.shikadi.net/wiki/Westwood_CPS_Format)
- [ModdingWiki: Westwood CMP Format](https://moddingwiki.shikadi.net/wiki/Westwood_CMP_Format)
