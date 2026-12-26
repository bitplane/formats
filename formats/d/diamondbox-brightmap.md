---
id: diamondbox-brightmap
name: "DiamondBOX BrightMap"
also_known_as: ["BUMP"]
kinds: ["raster"]
extensions: ["bump"]
mime_types: []
platforms: ["Amiga"]
developers: ["Nikolaj Thygesen"]
first_released: "<=2001"
date_basis: "sourced limit: DiamondBOX 1.12"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
---

# DiamondBOX BrightMap

Maps of light and dark for DiamondBOX, an Amiga program that edits photos in layers and took its ideas from Photogenics. An effect uses such a map to give a picture a surface, for example of wood or rock.

## How to recognise it

Only the ending is known.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| DiamondBOX (Amiga, closed) | the program itself |
| Konvertor (Windows, closed) | reads the file, by its own list |

## Documentation

No description was found.

- [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX) at Aminet: what the program does, and the list of its files
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

- [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX): five maps in the folder `BrightMaps` of the package

## Original software

- [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX) (2001) at Aminet, with a guide

The package was not unpacked for this page.

## Related formats

- [IFF-DEEP](../i/iff-deep.md): a picture format that the program loads and saves

## Technical specification

The package has `Bumpy.bump` (5,106 bytes), `Rings.bump` (1,226), `Rocky.bump` (13,969), `Squaress.bump` (253) and `Woody.bump` (3,815).

The archive program could make these files hardly any smaller: two of them not at all, and `Rocky.bump` only from 13,969 to 13,860 bytes. So the data in them is almost certainly packed already. How isn't known. The program can load ILBM, DEEP, JPEG and PNG, so a map may be one of these under another name.

## Open questions and notes

- Unpack the package and look at the first bytes of a map

## Sources

- Date: [DiamondBOX 1.12](https://aminet.net/package/gfx/edit/DiamondBOX), whose readme is of July 2001
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
