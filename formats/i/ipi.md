---
id: ipi
name: "IPI"
also_known_as: []
kinds: ["raster"]
extensions: ["ipi"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1993"
date_basis: "sourced"
registry_ids:
  just_solve: "IPI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "reverse engineering"]
---

# IPI

IPI is an obscure raster graphics format apparently associated with The Complete Image and The Complete Morph MS-DOS software by Paul D. Nettle. It is a simple uncompressed truecolor format, with a 4-byte header containing the dimensions in big-endian aka Motorola (not in little-endian aka Intel).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <http://www.paulnettle.com/pub/2D-Programs/CImage_3.13/>
  - [CIMAGE.ZIP](http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP) - The Complete Image v3.11
- <http://www.paulnettle.com/pub/2D-Programs/CMorph_2.10ub/>
  - [CMORPH21.ZIP](http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CMORPH21.ZIP) - The Complete Morph v2.10
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)

## Documentation

- [CIMAGE.ZIP](http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP) → CIMAGE.DOC, "IPI FILE FORMAT"

- Notes: CIMAGE.DOC: 4-byte header, then truecolour

## Samples

- [CIMAGE.ZIP](http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP) → DEMO.IPI
- [logo.zip](http://www.paulnettle.com/pub/2D-SourceCode/2D-BumpMapping/logo.zip) → back.ipi

## Original software

- The Complete Image 3.11; DOS; shareware
- Where: no copy found by title on archive.org
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- the published CMorph source was searched for IPI and has no IPI code
- a published layout exists, so this is a reader to write and not a puzzle
- Other work: PNGCrushCS open issue #831 (IPI (The Complete Image))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/IPI>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IPI), CC0
- <http://cd.textfiles.com/aspcd9502/FILES/GRAPHICS/CIMAGE.ZIP> data/p3/obtain/hits.json
- <https://github.com/nettlep/CMorph>
