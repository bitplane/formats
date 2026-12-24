---
id: multi-palette-picture
name: "Multi Palette Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["mpp"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["François Galea"]
first_released: "2012"
date_basis: "sourced"
registry_ids:
  just_solve: "Multi Palette Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mpp"]
opened_by: "open tool"
status: researched
needs: []
---

# Multi Palette Picture

Pictures for the Atari ST and STE with far more colours than the 16 these computers normally show. François Galea (Zerkman) made the format for a demo by Dune and Sector One and published it in October 2012, with a converter.

## How to recognise it

Begins with `MPP`. The extension is `.mpp`.

Names other tools give it: `Multi Palette Picture bitmap`.

## Versions and variants

There is one version with four ways to show a picture:

| Mode | Size | Colours stored per row |
|---|---|---|
| 0 | 320×199 | 52 |
| 1 | 320×199 | 46 |
| 2 | 320×199 | 54 |
| 3 | 416×273, the whole screen | 48 |

One mode needs an STE; the others also work on a plain ST.

## What opens it

| Program | What it does |
|---|---|
| [MPP 1.0.1](http://zerkman.sector1.fr/public/mpp/mpp-1.0.1.zip) | the author's own converter and viewer, with source |
| RECOIL | decodes all modes, also with two pictures shown in turn |
| [abydos](http://snisurset.net/code/abydos/) | decodes the picture |
| Farbfeld Utilities | named by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari ST(e) Multipalette Picture file format](http://zerkman.sector1.fr/index.php?post/2012/10/08/Atari-ST-Multipalette-Picture-file-format), by the author

## Samples

- [Gallery of MPP files](http://zerkman.sector1.fr/public/mpp/gallery.zip), by the author
- [dexvert samples: mpp](https://sembiance.com/fileFormatSamples/image/mpp/)

## Original software

- [MPP 1.0.1](http://zerkman.sector1.fr/public/mpp/mpp-1.0.1.zip): writes the format

## Related formats

- [Spectrum 512](../s/spectrum-512.md): an older way to get more colours on the Atari ST

## Technical specification

From RECOIL's source.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `MPP` |
| 3 | 1 | mode, 0 to 3 |
| 4 | 1 | how colours are stored: 9, 12 or 15 bits each. A further bit says that there are two pictures |
| 8 | 4 | length of extra data after the 12-byte header |

Then come the colours of every row and the pixels. The pixels are stored in the usual way of the Atari ST.

The lower 2 bits at offset 4 are 0 for 9 bits, 1 for 12 and 3 for 15; bit 2 says that there are two pictures, one after the other. The colours are one stream of bits, highest bit first, filled up to 2 bytes at its end.

A row starts with colours 1 to 15 from the stream (6 to 15 in mode 3, where the first six stay from the row before). In the other modes colour 0 is black. Then colours are replaced one at a time, again from 0, while the row is drawn: the first change is before pixel 33, 9, 4 or 69 in modes 0 to 3. The next is 4 pixels later in modes 0 and 3, 4 and 16 in turn in mode 1, and 8 in mode 2. In modes 0 and 3 there are longer steps after change 15 (88 or 112 pixels), 31 (12) and 37 (100), counted from 0. In modes 0, 1 and 2, change 32, 16 or 32 is black and not in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Multi_Palette_Picture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Multi_Palette_Picture), CC0
- [dexvert: `src/format/image/mpp.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/mpp.js)
- [recoil: `recoil.fu` line 14337](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14337)
- [Author's page](http://zerkman.sector1.fr/index.php?post/2012/10/08/Atari-ST-Multipalette-Picture-file-format)
