---
id: circus-ps2-grp
name: "Circus GRP (PlayStation 2)"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["grp", "dat"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Circus"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# Circus GRP (PlayStation 2)

Packed pictures with 32 bits for each pixel, from PlayStation 2 versions of visual novels such as the Da Capo games, Gift: Prism, Harukaze P.S, Suika A.S+, True Tears and Mai-HiME: Unmei no Keitouju. They lie in `.dat` files.

## How to recognise it

No signature. The name in the container ends with `GRP`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/circus.gd) (GDScript) | unpacks the container and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `circus.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/circus.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [Circus CRX picture](../c/circus-crx.md): the pictures of Circus games on Windows

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | skipped |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | not known |
| 16 | 4 | size of the packed data |
| 0x80 | | packed data |

Unpacked, a pixel is red, green, blue, alpha. An alpha of 128 is solid.

**Packing.** A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). The first byte `t` of a copy says how it is built. Distances count back from the place that is written next.

| `t` | Length | Distance |
|---|---|---|
| 0xC0 to 0xFF | (t >> 2 & 15) + 4 | low 2 bits of `t` as the high bits, next byte as the low 8 |
| 0x80 to 0xBF | (t >> 5 & 3) + 2 | t & 31; if that is 0, the next byte |
| 0x7F | next two bytes + 2 | the two bytes after them |
| 0 to 0x7E | t + 4 | next two bytes |

In the second line bit 7 is not part of the length, so only bits 5 and 6 count, and `t` from 0x80 to 0xBF gives 2 or 3.

**Container.** It starts with the number of files `n` (4 bytes). A list of 8 bytes for each file follows, which the reader skips. At 8n + 4 the names begin, 64 bytes for each file: the name, then the start of the file at 0x38 and its size at 0x3C.

## Open questions and notes

- The maker given here is that of the Da Capo games. The makers of the other games were not looked up.
- No other reader was found under this name in GARbro or Verviewer. GARbro reads the Windows formats of Circus.

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `circus.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/circus.gd)
- [Wikipedia: Da Capo](https://en.wikipedia.org/wiki/Da_Capo_%28visual_novel%29): made by Circus, also on the PlayStation 2
