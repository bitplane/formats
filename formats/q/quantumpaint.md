---
id: quantumpaint
name: "QuantumPaint"
also_known_as: ["PBX"]
kinds: ["raster"]
extensions: ["pbx"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Eidersoft"]
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "QuantumPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["quantumPaint"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# QuantumPaint

Pictures from Quantum Paint, a painting program for the Atari ST by Eidersoft. The program can show many more colours than the usual 16, by changing them while the screen is drawn.

## How to recognise it

Begins with three zero bytes. The fourth is `00`, `01`, `80` or `81`. The extension is `.pbx`.

## Versions and variants

| Fourth byte | What it is | Source |
|---|---|---|
| `00` | 320×200, 16 colours at a time, up to 128 in all | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14241), [AtariForumWiki](https://temlib.org/AtariForumWiki/index.php/QuantumPaint_file_format) |
| `01` | 640×200, 4 colours at a time, up to 32 in all | as above |
| `80` | 320×200, 32 colours for each line; the 512-colour kind | as above |
| `81` | the same, with two sets of colours shown in turn; the 4,096-colour kind | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all four kinds |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [QuantumPaint file format](https://temlib.org/AtariForumWiki/index.php/QuantumPaint_file_format), AtariForumWiki: the header, the colours, the packing and the order of the columns, with a small public-domain routine by Hans Wessels that picks the colour
- [Quantum Paint 1.2](https://www.atarimagazines.com/startv3n2/quantumpaint.html), START volume 3, number 2: a review of the program
- [Quantum Paint](https://www.atariuptodate.de/en/645/quantum-paint), AtariUpToDate

## Samples

- [dexvert samples: quantumPaint](https://sembiance.com/fileFormatSamples/image/quantumPaint/)

## Original software

None recorded yet.

## Related formats

- [Spectrum 512](../s/spectrum-512.md): another program with many colours on the same computer

## Technical specification

From the AtariForumWiki's description, checked against RECOIL's source. Numbers have the high byte first.

**Header, 128 bytes:** three zero bytes, the kind, and a word that is `80 01` if the rest is packed. In files that are not packed, version 2.00 of the program writes `80 00` there. Version 1.00 seems to write `00 00` for the first kind and `03 33` for the second. The meaning of the other 122 bytes isn't known.

**Colours of kinds `00` and `01`, 384 bytes:** eight sets of 48 bytes.

| Offset in the set | Size | Meaning |
|---|---|---|
| 0 | 32 | 16 colours |
| 32 | 2 | first row that uses the set |
| 34 | 2 | 0 if the set is not used |
| 36 | 2 | first colour of a cycle |
| 38 | 2 | last colour of the cycle |
| 40 | 2 | time between steps, in screen refreshes; 0 is fastest |
| 42 | 2 | 0 no cycle, 1 to the right, `FF FF` to the left |
| 44 | 4 | not known; should be 0 |

The first set should always be in use and begin at row 0.

**Colours of kinds `80` and `81`:** 32 colours for each of the 200 rows, 12,800 bytes. Kind `81` has two such blocks, one after the other, for the same picture. A pixel's value from 0 to 15 picks one of the first 16 colours of the row or, further to the right, one of the last 16. For value *c*, the last 16 begin at column 10*c* + 76, less 6 if *c* is odd, plus 12 if *c* is over 7.

**Picture:** 32,000 bytes, in the Atari's own screen layout.

If the file is packed, the colours and the picture are one PackBits stream. The picture is then stored in columns one word wide, each from top to bottom. The columns of the first bit plane come first, from left to right, then those of the second, and so on: four groups for 320×200, two for 640×200.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QuantumPaint), CC0
- [dexvert: `src/format/image/quantumPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/quantumPaint.js)
- [recoil: `recoil.fu` line 14241](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14241)
- <https://www.atarimagazines.com/startv3n2/quantumpaint.html>
- [QuantumPaint file format](https://temlib.org/AtariForumWiki/index.php/QuantumPaint_file_format), AtariForumWiki
