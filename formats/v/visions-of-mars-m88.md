---
id: visions-of-mars-m88
name: "Visions of Mars M88 file"
also_known_as: ["M88 Movie"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["m88"]
mime_types: []
platforms: []
developers: []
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
needs: ["developer", "date", "specification", "second reader"]
---

# Visions of Mars M88 file

A file with pictures, palettes and sound from the CD-ROM Visions of Mars. It is made of slots of 2048 bytes, the size of a sector on a CD.

## How to recognise it

The letters `M441` are at offset 8.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV game tool](https://nihav.org/game_tool.html) | takes out the pictures as PPM files, the sound as WAV files and the palettes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/archives/m88.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The head takes 0x800 bytes; only the letters at 8 are known. After that come slots of 0x800 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | kind |
| 2 | 2 | 0 |
| 4 | 4 | size of the item, or 0 |
| 8 | 2040 | data |

With a size of 0 the slot goes on with the last item of the same kind. Slots of different kinds can therefore be mixed.

| Kind | Content |
|---|---|
| 0, 3 | palette: 4 bytes for each colour, blue, green, red and one unused |
| 1 | sound: 8 bits, one channel, 22050 samples per second |
| 2 | picture |

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | unknown |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 50 | unknown |
| 0x3C | | pixels, 1 byte each, from the top row down, not packed |

A picture uses the last palette that began before it in the file, of kind 0 or 3.

## Open questions and notes

- The tool gives single pictures, without the time between them. Whether the disc shows them as a film isn't said, only the name "M88 Movie" suggests it.
- Still to find: maker of the software
- Still to find: year of the disc
- Still to find: how the disc's player uses the time of the pictures

## Sources

- Date: no source
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
