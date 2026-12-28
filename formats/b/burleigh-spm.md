---
id: burleigh-spm
name: "Burleigh SPM"
also_known_as: ["Burleigh IMG", "Burleigh exported data"]
kinds: ["scientific or geospatial"]
extensions: ["img", "txt", "bin"]
mime_types: []
platforms: []
developers: ["Burleigh Instruments"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Burleigh SPM

Height pictures from scanning probe microscopes by Burleigh, which feel a surface with a fine tip.

## How to recognise it

There is no signature. The first four bytes are the version as a decimal number. The extension is `.img`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | not found | Short header; the settings are in the last 40 bytes | [Bio-Formats](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/BurleighReader.java) |
| 2 (2.1) | not found | Header of 260 bytes with all settings | as above, [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) |

**Exported files** (`.txt`, `.bin`) are another form: a text header and then the values as text or as 16-bit numbers.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | decodes the picture: listed as Burleigh IMG v2.1 |
| Bio-Formats | decodes the picture: its source reads the pixels |
| Gwyddion | decodes the picture: also reads the exported files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: `BurleighReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/BurleighReader.java)
- [Gwyddion: file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Gwyddion: `burleigh_exp.c`](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/burleigh_exp.c), the reader for exported files, in a copy of its source on GitHub

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for the maker and its microscopes, without a result. The [maker's site in March 2000](https://web.archive.org/web/20000302164813/http://burleigh.com:80/) names its microscopes; no download was seen on its first page.

## Related formats

None found yet.

## Technical specification

From the source of Bio-Formats. Numbers are little-endian. After the version come the width and the height, 2 bytes each. The pixels start at offset 8 in version 1 and at 260 in version 2, with 16 bits each and without packing. The settings tell the size of the area in three directions, the time per pixel, the voltage and the current.

**Exported files**, from Gwyddion's source; no second reader was found. The first line is `.Image Data`. Lines that start with a dot follow. One of them is `.Binary Format, Header Length=`, with the length of the header and `Integer 16 bits`, if the values are binary. Then come `X Scale:`, `X Pixel:`, `Y Scale:`, `Y Pixel:` and `Z Scale:` with the size and the number of points. The values are signed 16-bit numbers, little-endian, or whole numbers as text. Times the scale in z and divided by 32768 they give the height.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Gwyddion: `burleigh_exp.c`](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/burleigh_exp.c)
