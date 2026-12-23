---
id: quantumpaint
name: "QuantumPaint"
also_known_as: ["PBX"]
kinds: ["raster"]
extensions: ["pbx"]
mime_types: []
platforms: ["Atari ST/STE"]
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
needs: ["date", "documentation"]
---

# QuantumPaint

Pictures from Quantum Paint, a painting program for the Atari ST by Eidersoft. The program can show many more colours than the usual 16, by changing them while the screen is drawn.

## How to recognise it

Begins with three zero bytes. The fourth is `00`, `01`, `80` or `81`. The extension is `.pbx`.

## Versions and variants

| Fourth byte | What it is | Source |
|---|---|---|
| `00` | 320×200, 16 colours at a time | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14241) |
| `01` | 640×200, 4 colours at a time | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14241) |
| `80` | 320×200 with more colours in each line | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14241) |
| `81` | the same, with two pictures shown in turn | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14241) |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes all four kinds |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found on the file.

- [Quantum Paint 1.2](https://www.atarimagazines.com/startv3n2/quantumpaint.html), START volume 3, number 2: a review of the program
- [Quantum Paint](https://www.atariuptodate.de/en/645/quantum-paint), AtariUpToDate

## Samples

- [dexvert samples: quantumPaint](https://sembiance.com/fileFormatSamples/image/quantumPaint/)

## Original software

None recorded yet.

## Related formats

- [Spectrum 512](../s/spectrum-512.md): another program with many colours on the same computer

## Technical specification

From RECOIL's source. The header has 128 bytes. Then come the palettes and the screen, as the Atari keeps it in memory. If bytes 4 and 5 are `80 01`, everything after the header is packed with PackBits. For the first two kinds, each palette has 48 bytes and says at which row it begins.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QuantumPaint), CC0
- [dexvert: `src/format/image/quantumPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/quantumPaint.js)
- [recoil: `recoil.fu` line 14241](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14241)
- <https://www.atarimagazines.com/startv3n2/quantumpaint.html>
