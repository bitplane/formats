---
id: graph
name: "Graph"
also_known_as: []
kinds: ["raster"]
extensions: ["all"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Adam Bienias"]
first_released: "?1985"
date_basis: "estimate: no source names the year"
registry_ids:
  just_solve: "Graph"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["all"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# Graph

A picture format of `GRAPH.COM`, a program for the Atari 8-bit computers by Adam Bienias. The picture is made like a text screen, with characters whose shapes are pieces of the picture.

## How to recognise it

Extension `.all`. There is no signature. The size is 989 bytes plus a multiple of 1,024.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAll`: a reader, with the layout in a comment
- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html): describes the other kind of `.all` file, not this one

## Samples

- [dexvert samples: all](https://sembiance.com/fileFormatSamples/image/all/)

## Original software

Not found. The titles of archive.org were searched for "Adam Bienias" and "GRAPH.COM". No site of the maker is known.

## Related formats

- [Graph2Font](../g/graph2font.md): also writes files with the extension `.all`, which join its character sets, screen and table. They have 30 rows, and this format has 24

## Technical specification

From RECOIL. A file has these parts:

| Size | Content |
|---|---|
| 24 | for each row of characters, the number of its character set, 0 to 7 |
| 1,024 for each | one to eight character sets of 128 characters, 8 bytes each |
| 960 | the characters on the screen, 40 to a row, 24 rows |
| 5 | colours: the four of the playing field (PF0 to PF3), then the background |

The screen is of the kind that ANTIC, the video chip, calls mode 4: a character is 4 pixels wide and 8 high, with two bits for each pixel, the highest bits left. The picture has 160×192 pixels. The value 0 is the background, 1 is PF0 and 2 is PF1. The value 3 is PF2, or PF3 if bit 7 of the character is set.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Graph), CC0
- [recoil: `recoil.fu` line 18755](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L18755)
- [Graph2Font manual](https://g2f.atari8.info/instrukcja_eng.html)
