---
id: ipi
name: "IPI"
also_known_as: []
kinds: ["raster"]
extensions: ["ipi"]
mime_types: []
platforms: ["DOS"]
developers: ["Paul D. Nettle"]
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "IPI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: []
---

# IPI

IPI is an obscure raster graphics format apparently associated with The Complete Image and The Complete Morph MS-DOS software by Paul D. Nettle. It is a simple uncompressed truecolor format, with a 4-byte header containing the dimensions in big-endian aka Motorola (not in little-endian aka Intel).

## How to recognise it

Extension `.ipi`. There is no signature.

## Versions and variants

None were found.

## What opens it

No open reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

| Program | What it does |
|---|---|
| The Complete Image (DOS) | original program |

## Documentation

- [CIMAGE.ZIP](http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP) → CIMAGE.DOC, "IPI FILE FORMAT"

- Notes: CIMAGE.DOC: 4-byte header, then truecolour

## Samples

- [CIMAGE.ZIP](http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP) → DEMO.IPI
- [logo.zip](http://www.paulnettle.com/pub/2D-SourceCode/2D-BumpMapping/logo.zip) → back.ipi

## Original software

- [The Complete Image 3.11](http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP), DOS
- [The Complete Image 3.13](http://www.paulnettle.com/pub/2D-Programs/CImage_3.13/), DOS

## Related formats

None recorded yet.

## Technical specification

A 4-byte header with the width and height, then plain pixels in full colour (ArchiveTeam wiki). The program's manual has a chapter about the format.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IPI>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IPI), CC0
- <http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP>
- <https://github.com/nettlep/CMorph>
