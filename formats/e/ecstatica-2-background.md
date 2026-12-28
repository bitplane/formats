---
id: ecstatica-2-background
name: "Ecstatica II packed background"
also_known_as: ["hires RAW"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["raw"]
mime_types: []
platforms: ["DOS"]
developers: ["Andrew Spencer Studios"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the demo"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Ecstatica II packed background

Backgrounds of the game Ecstatica II. Next to the picture with 8 bits per pixel there is a second one with 16 bits per pixel that says how far away each point is, so that figures can walk behind things.

## How to recognise it

If the file starts with `mh`, it is a plain [HSI Raw](../h/hsi-raw.md) picture with the distances after it. Otherwise its first two bytes have no known meaning, and two lengths of 4 bytes follow.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ecstatica](https://github.com/xesf/ecstatica) | a new version of the game's program in C that loads the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ecstatica, `packed-background.md`](https://github.com/xesf/ecstatica/blob/90d01291319aaa0b909fc91aa3a15ce020b3f0de/docs/formats/packed-background.md): both kinds and the packing. The repository has a file for Claude (`CLAUDE.md`)
- [ecstatica, `asm_f.c`](https://github.com/xesf/ecstatica/blob/90d01291319aaa0b909fc91aa3a15ce020b3f0de/src/asm_f.c): the code that unpacks both parts
- [ecstatica, `palette-files.md`](https://github.com/xesf/ecstatica/blob/90d01291319aaa0b909fc91aa3a15ce020b3f0de/docs/formats/palette-files.md): the palette

## Samples

The [demo](https://archive.org/details/EcstaticaII_1020) has many `.RAW` files, by its list, for example `e2demo/HIRES/0439.RAW`. It was not opened for this page.

## Original software

- [Ecstatica II Demo](https://archive.org/details/EcstaticaII_1020) (DOS, 1996)
- [Ecstatica 2](https://archive.org/details/msdos_Ecstatica_2_1996) (DOS)

None of them was opened for this page.

## Related formats

- [HSI Raw](../h/hsi-raw.md): the plain kind is a picture of this format

## Technical specification

The file doesn't say how large the picture is. It has the size of the screen, normally 640 × 480. Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | anything but `mh` |
| 2 | 4 | length of the packed picture |
| 6 | 4 | length of the packed distances |
| 10 | | packed picture, then packed distances |

**Packing of the picture.** Each piece starts with one byte. The upper 6 bits are the number of pixels; 0 ends the picture. The lowest 2 bits are the kind:

| Kind | Meaning |
|---|---|
| 0 | each byte holds two differences of 4 bits with sign, the low half first; each is added to the last value |
| 1, 3 | one byte follows; it is repeated |
| 2 | plain bytes follow |

The last value is 0 at the start and is kept from one piece to the next.

**Packing of the distances.** The same, but the values have 16 bits, and every number read is multiplied by 4 first:

| Kind | Meaning |
|---|---|
| 0 | two differences of 4 bits in each byte, the low half first |
| 1 | one difference of 8 bits for each point |
| 2 | plain numbers of 2 bytes |
| 3 | one number of 2 bytes; it is repeated |

**Palette.** It is in another file, `.pal` or `.pa2`, with 794 bytes: 2 bytes that aren't used, 24 bytes that control changes of the colours, and 256 colours of red, green and blue with values from 0 to 63.

## Open questions and notes

- With an odd number of 4-bit differences, the high half of the last byte isn't used.

## Sources

- Date: [Ecstatica II Demo](https://archive.org/details/EcstaticaII_1020)
- [ecstatica, `packed-background.md`](https://github.com/xesf/ecstatica/blob/90d01291319aaa0b909fc91aa3a15ce020b3f0de/docs/formats/packed-background.md)
- [ecstatica, `asm_f.c`](https://github.com/xesf/ecstatica/blob/90d01291319aaa0b909fc91aa3a15ce020b3f0de/src/asm_f.c)
- [ecstatica, `palette-files.md`](https://github.com/xesf/ecstatica/blob/90d01291319aaa0b909fc91aa3a15ce020b3f0de/docs/formats/palette-files.md)
- Maker: <https://en.wikipedia.org/wiki/Ecstatica_II>
