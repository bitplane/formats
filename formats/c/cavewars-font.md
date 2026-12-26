---
id: cavewars-font
name: "Cavewars font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["DOS"]
developers: ["Broken Arrow Entertainment"]
first_released: "1996"
date_basis: "sourced"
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

# Cavewars font

Bitmap fonts of Cavewars, a strategy game for DOS.

## How to recognise it

There is no mark at the start. The one font that was opened starts with 94, the number of its characters, in four bytes. The ending is `.fnt`, which many other fonts use as well.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Cavewars (DOS, closed) | the game itself |

## Documentation

No description was found.

## Samples

The demo below has two fonts. `ARIAL.FNT` in the folder `SPR` was opened.

## Original software

- [Demo of Cavewars](https://archive.org/details/Cavewars_1020) (1996) at the Internet Archive

Its data files were opened for this page. The game was not run.

## Related formats

- [Cavewars sprite](../c/cavewars-sprite.md): pictures of the same game

## Technical specification

Worked out from `ARIAL.FNT`, which can be read to the last byte with it.

| Size | Meaning |
|---|---|
| 4 | number of characters, 94, the low byte first |
| 1 | height of all characters, 10 |

Then for each character one byte for its width, and width × height bytes for its pixels, row by row. A pixel is 0 or 1.

## Open questions and notes

- Which character comes first isn't said in the file. With 94 of them it is probably `!`, the first after the space in ASCII
- The second font of the demo wasn't opened

## Sources

- Date: [Demo of Cavewars](https://archive.org/details/Cavewars_1020)
- [Demo of Cavewars](https://archive.org/details/Cavewars_1020), for the file
