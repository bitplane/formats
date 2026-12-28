---
id: naruto-nintendo-ds-graphics
name: "Naruto graphics for the Nintendo DS (ACL, ACG, ASC)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["acl", "acg", "asc"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Tose"]
first_released: "<=2007"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["original software", "samples", "specification"]
---

# Naruto graphics for the Nintendo DS (ACL, ACG, ASC)

Palettes (`.acl`), tiles (`.acg`) and tile maps (`.asc`) of a Naruto game for the Nintendo DS with the game code `YN5E`. The name in the source, `NARUTO_POTN`, points to Naruto: Path of the Ninja.

## How to recognise it

The files have no head and no mark. Files of the console's usual editors can have the same endings: see [Intelligent Systems graphics (ICG, ICL, ISC, ACG, ACL, ASC, AOB)](../i/intelligent-systems-icg-isc.md), where they start with a mark of their own.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/Games/NARUTO_POTN.cs) (Windows, C#) | shows all three. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`NARUTO_POTN.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/Games/NARUTO_POTN.cs), a reader with few comments

## Samples

None recorded yet.

## Original software

Not found. The code `YN5E` is Naruto: Path of the Ninja, North America, by [a list of game codes](https://github.com/izzy2lost/ds-covers/blob/6d5cb8cc38d289a7ba4f0333fe2588405a41d79a/titles/EN.txt). archive.org was searched on 28 December 2026 for that name; it has films about the games, not this game.

## Related formats

- [Nintendo DS bare graphics files (NTFT, NBFC, NBFS)](../n/nintendo-ds-ntft.md): other bare graphics files of the console
- [Intelligent Systems graphics (ICG, ICL, ISC, ACG, ACL, ASC, AOB)](../i/intelligent-systems-icg-isc.md): other files with the same endings

## Technical specification

Numbers have the low byte first.

- `.acl`: colours of 2 bytes, 5 bits each, red lowest.
- `.acg`: tiles of 8×8 pixels. Tinke takes the number of bits from the palette, or 8 bits without one.
- `.asc`: 2 bytes for each place on the screen: bits 0 to 8 tile number, bits 14 and 15 palette. The reader leaves out the other bits.

## Open questions and notes

- The map differs from the usual one of the console, where the tile number has 10 bits and the palette 4. Bits 9 to 13 may still have a meaning that the reader doesn't know.
- Still to find: full name of the game
- Still to find: meaning of the other bits of the map

## Sources

- Date, maker: [Wikipedia: List of Naruto video games](https://en.wikipedia.org/wiki/List_of_Naruto_video_games)
- Name of the game: [a list of game codes](https://github.com/izzy2lost/ds-covers/blob/6d5cb8cc38d289a7ba4f0333fe2588405a41d79a/titles/EN.txt)
- [`NARUTO_POTN.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/Images/Images/Games/NARUTO_POTN.cs)
