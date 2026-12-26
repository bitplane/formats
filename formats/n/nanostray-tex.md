---
id: nanostray-tex
name: "Nanostray texture (TEX.)"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Shin'en Multimedia"]
first_released: "<=2005"
date_basis: "sourced limit: the year of Nanostray, [Wikipedia](https://en.wikipedia.org/wiki/Nanostray)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "software that opens it", "specification"]
---

# Nanostray texture (TEX.)

Textures of the shooter Nanostray for the Nintendo DS.

## How to recognise it

The first four bytes are `TEX.`.

## Versions and variants

None recorded.

## What opens it

Nothing found.

## Documentation

- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm) by Martin Korth

## Samples

None recorded yet.

## Original software

- Nanostray, a game by Shin'en Multimedia

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console

## Technical specification

Numbers have the low byte first and are 4 bytes long.

| Offset | Meaning |
|---|---|
| 0 | `TEX.` |
| 4 | texture kind of the console, 1 to 7 |
| 8 | width as a power of two: 8 << n |
| 12 | height as a power of two: 8 << n |
| 16 | usually 0, 1 in one file. Perhaps for a transparent colour 0 |
| 20 | width in pixels |
| 24 | height in pixels. It can be smaller than the power of two |
| 28 | offset of the palette, 0x34 |
| 32 | packed size of the palette |
| 36 | not known, usually the same offset as at 44 |
| 40 | not known, usually 0 |
| 44 | offset of the pixels |
| 48 | packed size of the pixels |

The palette and the pixels each start with 4 bytes: how they are packed (0 not at all, 0x10 with the LZSS method of the console) and the unpacked size in 3 bytes. Each part is filled up to a multiple of 4 bytes. The palette is usually not packed. Its colours have 2 bytes, with red in the lowest bits.

## Open questions and notes

- Still to find: meaning of the unknown fields

## Sources

- [Wikipedia: Nanostray](https://en.wikipedia.org/wiki/Nanostray): maker and year
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
