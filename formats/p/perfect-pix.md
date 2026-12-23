---
id: perfect-pix
name: "Perfect Pix"
also_known_as: []
kinds: ["raster"]
extensions: ["eve", "odd", "pph"]
mime_types: []
platforms: ["Amstrad CPC"]
developers: ["Rhino, Batman Group"]
first_released: "2016"
date_basis: "sourced"
registry_ids:
  just_solve: "Perfect Pix"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["perfectPix"]
opened_by: "open tool"
status: researched
needs: []
---

# Perfect Pix

A set of picture tools for the Amstrad CPC by Rhino of Batman Group. It gets extra colours by flipping between two screens. A picture is three files: `.odd` and `.eve` hold the two screens and `.pph` says how to combine them.

## How to recognise it

There is no signature. The first byte of the `.pph` file is the mode: 3, 4 or 5.

## Versions and variants

| Mode | Largest size | Colours | Source |
|---|---|---|---|
| R (3) | 384x272 | 16, from 27 | [Pouët](https://www.pouet.net/prod.php?which=67770) |
| B0 (4) | 192x272 | 136, from 378 | same |
| B1 (5) | 384x272 | 307, with up to 34 palettes down the screen | same |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all three modes; needs the `.odd` and `.eve` files beside the `.pph`; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pouët: Perfect Pix](https://www.pouet.net/prod.php?which=67770); the author describes the `.pph` file in a comment of 18 July 2016
- [Announcement at CPCWiki](http://www.cpcwiki.eu/forum/applications/perfect-pix/)

## Samples

- [dexvert samples: perfectPix](https://sembiance.com/fileFormatSamples/image/perfectPix/)

## Original software

- [Perfect Pix](https://www.pouet.net/prod.php?which=67770), Amstrad CPC, 2016

## Related formats

None recorded yet.

## Technical specification

The `.pph` file holds the mode byte, width and height as 16-bit numbers, the number of palettes and the first palette: 16 colours, or 4 in mode B1. In mode B1 each further palette follows with the number of lines the one before it covers. The `.odd` and `.eve` files are plain CPC screen data in line order.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.pouet.net/prod.php?which=67770>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Perfect_Pix), CC0
- [recoil: `recoil.fu` line 6464](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6464)
