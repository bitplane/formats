---
id: piclab-raw
name: "PICLAB raw picture (R8, G8, B8)"
also_known_as: ["RAW"]
kinds: ["raster"]
extensions: ["r8", "g8", "b8"]
mime_types: []
platforms: ["DOS"]
developers: ["Lee Daniel Crocker", "Stone Soup Group"]
first_released: "<=1991"
date_basis: "sourced limit: a newsletter of June 1991 names Piclab 1.81"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# PICLAB raw picture (R8, G8, B8)

Bare pixels as written by PICLAB, a public domain program for work on pictures under MS-DOS. A colour picture becomes three files, one each for red, green and blue.

## How to recognise it

No mark. The ending tells the colour. Each file has as many bytes as the picture has pixels.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PICLAB | `RSAVE` writes the files and `RLOAD` reads them |

## Documentation

- [Help text of PICLAB](https://github.com/TJBChris/memorex_vis/blob/303bccc5f6548144336885400113a527a3041e6d/tandy/NTSCDISC/SOFTWARE/PICLAB/PL.HLP): the commands `RSAVE` and `RLOAD`
- [Read-me of a colour quantizer](https://github.com/dwilliamson/GDMagArchive/blob/701948bbd74b7ae765be8cdaf4ae0f875e2bbf8e/dec95/varmincq/README.TXT) (Game Developer magazine, December 1995): how to make the three files with PICLAB

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Cubicomp PictureMaker](../c/cubicomp-picturemaker.md): uses the endings `.r8`, `.g8` and `.b8` for another format

## Technical specification

One byte for each pixel and nothing else, says the help text. A colour picture has the files `.R8`, `.G8` and `.B8`; a picture with one plane has only `.R8`. Width and height are not in the files: `RLOAD` has to be told both, and the word `COLOR` or `MONO` for three colours or one. A picture with a palette is read as `MONO`, and its palette comes from another file.

## Open questions and notes

None recorded.

## Sources

- [Remote Imaging Group Newsletter 25](https://archive.org/details/remoteimaginggro00unse_5), June 1991: Piclab 1.81 by Lee Daniel Crocker and the Stone Soup Group
- [Help text of PICLAB](https://github.com/TJBChris/memorex_vis/blob/303bccc5f6548144336885400113a527a3041e6d/tandy/NTSCDISC/SOFTWARE/PICLAB/PL.HLP)
- [Read-me of a colour quantizer](https://github.com/dwilliamson/GDMagArchive/blob/701948bbd74b7ae765be8cdaf4ae0f875e2bbf8e/dec95/varmincq/README.TXT)
