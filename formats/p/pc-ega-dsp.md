---
id: pc-ega-dsp
name: "PC EGA screen (.dsp)"
also_known_as: []
kinds: ["raster"]
extensions: ["dsp"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "documentation", "developer"]
---

# PC EGA screen (.dsp)

A picture of an EGA screen with 640 × 350 pixels in 16 fixed colours. Which program made it is not known. ChangeFSI, the picture converter of RISC OS, reads it. Its author worked the layout out by trying and had only two examples.

## How to recognise it

It cannot be recognised by its content. ChangeFSI goes by the name alone.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ChangeFSI](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/) | reads |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats), the text about formats that comes with ChangeFSI

## Samples

None recorded yet.

## Original software

Not found. The description names no program or maker, so there was no name to search for.

## Related formats

None known.

## Technical specification

From the program ChangeFSI. No second reader was found.

1. 16 bytes, which are skipped.
2. 350 rows. Each row has four bit planes of 80 bytes one after another. ChangeFSI reads them with its routine for [ILBM](../i/ilbm.md), so the first plane is the lowest bit.

There is no palette. Colours 0 to 7 are black, blue, green, cyan, red, magenta, yellow and light grey. Colours 8 to 15 are dark grey and the light forms of the others.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [ChangeFSI, the program](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/ChangeFSI)
- [Formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
