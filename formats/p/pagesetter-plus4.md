---
id: pagesetter-plus4
name: "Pagesetter (Plus/4)"
also_known_as: ["Plus4 Pagesetter page", "Pagesetter block", "Pagesetter graphic"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Commodore Plus/4"]
developers: ["Frank Voigtlaender (FV-Soft)"]
first_released: "1989"
date_basis: "sourced: the page on the program at Plus/4 World"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# Pagesetter (Plus/4)

Black and white pictures of Pagesetter, a page layout program for the Commodore Plus/4 that follows the example of Pagefox on the Commodore 64. A file is a whole page, a block cut from one, or a screen.

## How to recognise it

The second byte, the high part of the load address, gives the kind:

| Second byte | Name begins | Kind | Packed |
|---|---|---|---|
| `5E` | `S.` or `P.` | page | yes |
| `48` | `B.` | block | no |
| `20` | `G.` | graphic | no |
| `1C` | `G.` | graphic | yes |

GoDot gives the full load addresses as $5EFE, $4800, $2000 and $1C00.

## Versions and variants

The table above lists the kinds.

## What opens it

| Program | What it does |
|---|---|
| [GoDot](https://github.com/godot64/GoDot) | loads a part of 320 × 200 pixels of any kind, and saves graphics |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GoDot: Pagesetter loader](https://www.godot64.de/german/l_psets.htm): the kinds, the addresses and the packing (in German)
- [GoDot: l_PSetSelect.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_PSetSelect.a): the loader's source

## Samples

None recorded yet.

## Original software

Not found. The page on [Page-Setter](https://plus4world.powweb.com/software/Page-Setter) at Plus/4 World, 1989, German, says "No downloads available". It names later versions, 2.0 and 256k, a cartridge, and a demo version on the disk magazines Softy 13 and Club Info 05. archive.org was searched on 28 December 2026 too.

## Related formats

- [Printfox bitmap](../p/printfox-bitmap.md): the pictures of Printfox and Pagefox

## Technical specification

| Kind | Size | After the load address |
|---|---|---|
| page | 440 × 720 pixels: 55 cells × 90 rows, 39,600 bytes | 2 bytes with the end address of the unpacked data, then packed pixels |
| block | given in the header | 16 bytes of header, then plain pixels |
| graphic, plain | 320 × 200 pixels: 40 cells × 25 rows | plain pixels |
| graphic, packed | the same | 2 bytes with the end address, then packed pixels |

In the header of a block, the byte at offset 6 of the file is the height in rows of cells and the byte at offset 8 the width in cells. The meaning of the others isn't known.

**Packing.** `DD`, a count and a value stand for that many times the value; a count of 0 means 256. Every other byte stands for itself.

**Pixels.** Rows of cells from the top, cells from the left, eight bytes for each cell from top to bottom, the highest bit on the left. A set bit is black; GoDot turns all bits over on loading.

## Open questions and notes

- The date limit is the first version of GoDot's loader, October 1993.
- The Atari and Amiga programs with similar names have nothing to do with this one.

## Sources

- Date, maker: [Page-Setter at Plus/4 World](https://plus4world.powweb.com/software/Page-Setter)
- [GoDot: Pagesetter loader](https://www.godot64.de/german/l_psets.htm)
- [GoDot: l_PSetSelect.a](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_PSetSelect.a)
