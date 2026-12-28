---
id: cartes-michelin
name: "Cartes Michelin"
also_known_as: ["BIG"]
kinds: ["scientific or geospatial"]
extensions: ["big"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Cartes Michelin

Sheets of a road atlas by Michelin, by the name that XnView gives. A sheet is cut into squares, and each is a GIF picture.

## How to recognise it

There is no signature at the start. The first four numbers (4 bytes each, little-endian) are a width and height from 32 to 512 and two counts from 2 to 64, and each square starts with `GIF8`. The extension is `.big`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; a grid of tiles, each a whole GIF; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: CartesMichelin](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CartesMichelin/CartesMichelinFile.cs), a reader

## Samples

None recorded yet.

## Original software

Not found. The titles and texts on archive.org were searched for the name on 28 December 2026. They have only [the Michelin Red Guide for Europe, 2001](https://archive.org/details/tucows_181203_Michelin_Red_Guide_-_Europe_2001), a guide to hotels; nothing ties it to the ending `.big`.

## Related formats

- [GIF](../g/gif.md): each square of the map

## Technical specification

From PNGCrushCS, the only source found; it says that it was worked out by testing XnView's converter. After the four numbers comes a list with the place and the length of each square (4 bytes each), row by row. A length of zero means that the square is missing. The squares are complete GIF files.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CartesMichelin`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CartesMichelin)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 88
- [PNGCrushCS: CartesMichelin](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CartesMichelin/CartesMichelinFile.cs)
