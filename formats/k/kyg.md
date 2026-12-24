---
id: kyg
name: "KYG"
also_known_as: []
kinds: ["raster"]
extensions: ["kyg"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Kyss"]
first_released: "1992"
date_basis: "sourced; date in the author's source code, 28 February 1992"
registry_ids:
  just_solve: "KYG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["kyssKYG"]
opened_by: "open tool"
status: researched
needs: []
---

# KYG

A picture format by a programmer or group called Kyss for the FM Towns computers. wuimg's author knows it from one slide show program.

## How to recognise it

Files begin with `KYGformat ver`, then `.0.10` and a line end in the known version.

Names other tools give it: `KYG bitmap`.

## Versions and variants

Only version 0.10 is known, dated 28 February 1992 in the author's source.

## What opens it

| Program | What it does |
|---|---|
| wuimg | a full decoder |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`kygload.c`](https://gist.github.com/Sembiance/2ee395b8d3ebf5e6bfce12918c6aceb4): the author's own reader in C, with notes in Japanese

## Samples

- [dexvert samples: kyssKYG](https://sembiance.com/fileFormatSamples/image/kyssKYG/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers are little-endian:

| Offset | Size | Field |
|---|---|---|
| 0 | 20 | `KYGformat ver.0.10` and a line end |
| 20 | 80 | message |
| 100 | 1 | end of the message |
| 102 | 2 + 2 | width, height |
| 106 | 2 + 2 | position on screen |
| 112 | 4 | length of the packed data |
| 116 | 2 | type: 0 plain, 1 packed |
| 118 | 2 | number of colours, 32,768 |
| 132 | | pixels |

The author's source calls the header 128 bytes, but the compiler added gaps, so it is 132.

A pixel has 5 bits each of green, red and blue, in that order, below one spare bit. In packed data a control byte has two halves:

- **Lower 4 bits**: if they are not 0, first copy one pixel. The lowest 3 of them, called k, tell from where: width + 4 − k pixels back, so from the row above, between 4 pixels to the left (k = 0) and 3 to the right (k = 7). Before the start of the picture the value is 0. If the fourth bit is set, the pixel is used once. If not, the next byte says how often.
- **Upper 4 bits**: the number of new pixels that follow. Each has 2 bytes. If the spare bit is set, it is used once. If not, the next byte says how often.

Nothing is added to the counts. A control byte of 0 isn't expected.

## Open questions and notes

None recorded yet.

## Sources

- Date: [`kygload.c`](https://gist.github.com/Sembiance/2ee395b8d3ebf5e6bfce12918c6aceb4), the author's source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KYG), CC0
- [dexvert: `src/format/image/kyssKYG.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/kyssKYG.js)
- [wuimg: `src/lib/kyg.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/kyg.c)
