---
id: mi-band-2-font
name: "Mi Band 2 font (HMZK)"
also_known_as: ["HMZK"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["hmzk", "ft"]
mime_types: []
platforms: ["smartwatches"]
developers: ["Xiaomi"]
first_released: "2016"
date_basis: "sourced: the year of the device"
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

# Mi Band 2 font (HMZK)

The font of the Mi Band 2 by Xiaomi, a bracelet with a small screen that counts steps. It is a plain list of characters and their pictures.

## How to recognise it

`HMZK`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Bits'N'Picas](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/HMZKBitmapFontImporter.java) (Java) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bits'N'Picas: `HMZKBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/HMZKBitmapFontImporter.java) and [`HMZKBitmapFontExporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/exporter/HMZKBitmapFontExporter.java), source of a reader and a writer
- [Gadgetbridge: Mi Band 2 (HMZK) Font Format](https://codeberg.org/Freeyourgadget/Gadgetbridge/wiki) (not checked: the site refuses automated readers)

## Samples

None recorded yet.

## Original software

- [Zepp Life](https://play.google.com/store/apps/details?id=com.xiaomi.hm.health) (Android): the maker's program for the Mi Band series, once called Mi Fit

It isn't known whether today's version still has the font of the Mi Band 2. It was not opened for this page.

## Related formats

- [Cybiko font](../c/cybiko-font.md): a font of another small device

## Technical specification

From the source of Bits'N'Picas. Numbers have two bytes, the low one first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `HMZK` |
| 4 | 10 | not known. The first is 1, and the others are mostly `FF` |
| 14 | 2 | length of the list of characters in bytes |
| 16 | | list: the Unicode number of each character |
| | | pictures in the same order, 32 bytes each |

A picture has 16 × 16 pixels: two bytes for each row, from the top. The highest bit of the first byte is the left pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date, developer: [Wikipedia: Xiaomi Mi Band 2](https://en.wikipedia.org/wiki/Xiaomi_Mi_Band_2)
- [Bits'N'Picas: `HMZKBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/HMZKBitmapFontImporter.java)
- [`HMZKBitmapFontExporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/exporter/HMZKBitmapFontExporter.java)
- [Gadgetbridge: Mi Band 2 (HMZK) Font Format](https://codeberg.org/Freeyourgadget/Gadgetbridge/wiki)
