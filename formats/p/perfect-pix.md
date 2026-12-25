---
id: perfect-pix
name: "Perfect Pix"
also_known_as: []
kinds: ["raster"]
extensions: ["pph", "odd", "eve", "rwo", "rwe", "pct"]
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
| R (3) | 384x272 | 16, from 27 | [the manual](https://www.cpc-power.com/extra_lire_fichier.php?extra=notice&fiche=13139&slot=1&part=B&type=.pdf) |
| B0 (4) | 192x272 | 136, from 378 | same |
| B1 (5) | 384x272 | 307, with up to 34 palettes down the screen | same |

| Ending | What it is |
|---|---|
| `.pph` | header with mode, size and palettes |
| `.odd`, `.eve` | the two screens, one row after the other |
| `.rwo`, `.rwe` | the two screens in the order of the CPC's screen memory, written by the converter |
| `.pct` | a palette alone, for the paint program and the converter |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all three modes; needs the `.odd` and `.eve` files beside the `.pph`; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Pouët: Perfect Pix](https://www.pouet.net/prod.php?which=67770); the author describes the `.pph` file in a comment of 18 July 2016
- [Announcement at CPCWiki](http://www.cpcwiki.eu/forum/applications/perfect-pix/)
- [Manual of Perfect Pix](https://www.cpc-power.com/extra_lire_fichier.php?extra=notice&fiche=13139&slot=1&part=B&type=.pdf) by Alejandro del Campo (PDF): the three modes, the file types and both programs

## Samples

- [dexvert samples: perfectPix](https://sembiance.com/fileFormatSamples/image/perfectPix/)

## Original software

- [Perfect Pix](https://www.pouet.net/prod.php?which=67770), Amstrad CPC, 2016

## Related formats

None recorded yet.

## Technical specification

### The .pph file

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | mode: 3 for R, 4 for B0, 5 for B1 |
| 1 | 2 | width in pixels, low byte first: a multiple of 4, 384 at most |
| 3 | 2 | height, low byte first, 272 at most |
| 5 | 1 | number of palettes; 1 in modes R and B0 |
| 6 | 16 or 4 | the first palette: 16 colours, or 4 in mode B1 |

In mode B1 further palettes follow, 34 in all at most. Each starts with the number of rows that the palette before it covers. Then come its colours: four in RECOIL, three by the author's own words (see the notes). The last palette goes on to the bottom. In RECOIL the file has 22 bytes in modes R and B0, and 5 times (palettes + 1) bytes in mode B1. A colour is a number from 0 to 26, as the CPC's BASIC counts them. Each number has three levels (0, 80, FF hex) for each of the three basic colours.

### The .odd and .eve files

Both have the same length: height times a quarter of the width. Rows go from top to bottom, without a header. In modes R and B0 a byte has two pixels, as in the CPC's screen mode 0; in mode B1 it has four, as in screen mode 1.

A computer shows the two screens in turn, 50 times a second, so that the eye mixes the colours. In mode R half of the rows are also moved to the left by half of a wide pixel: the odd rows in the `.odd` screen, and the even rows in the `.eve` screen, counted from 0. RECOIL shows the average of both screens.

## Open questions and notes

- The author wrote on Pouët that a further palette has three bytes of colours; that would fit with the manual, where colour 0 is the same in all palettes. RECOIL reads four, and checks the length of the file by that. No file was opened to find out which one is right.
- In mode B0 the width in the header counts half-width pixels, because RECOIL takes a quarter of it as the length of a row, with two pixels in a byte. The largest picture of 192 pixels then has 384 in the header.
- The layout of the `.pct` palette isn't in the manual.

## Sources

- Date: <https://www.pouet.net/prod.php?which=67770>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Perfect_Pix), CC0
- [recoil: `recoil.fu` line 6464](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6464)
- [recoil: `recoil.fu` line 6419](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L6419)
- [Announcement at CPCWiki](http://www.cpcwiki.eu/forum/applications/perfect-pix/)
- [Manual of Perfect Pix](https://www.cpc-power.com/extra_lire_fichier.php?extra=notice&fiche=13139&slot=1&part=B&type=.pdf)
