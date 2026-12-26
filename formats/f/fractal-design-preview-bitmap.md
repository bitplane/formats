---
id: fractal-design-preview-bitmap
name: "Fractal Design preview bitmap"
also_known_as: []
kinds: ["raster"]
extensions: ["pix"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Fractal Design"]
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fractalDesignPreviewBitmap"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Fractal Design preview bitmap

Small preview pictures saved by several programs of Fractal Design, the maker of Painter.

## How to recognise it

Extension `.pix`. TrID's definition, from 4 files, has `00 00 01 00 00` at the start and `00 11 02 FF 0C 00` at offset 270.

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- Fractal Design Painter 3 (1994), Windows, and versions 4 and 5, on archive.org; one is [here](https://archive.org/details/fdp-2.0). Whether they write this file was not checked

## Related formats

- [PICT](../p/pict.md): the picture that seems to be inside

## Technical specification

Not written yet.

## Open questions and notes

The start of the file looks like a Macintosh resource file with a PICT picture in it. If so, any PICT reader could be used after removing the wrapping. This was not tried.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Fractal Design Preview bitmap)
- <https://archive.org/details/fdp-2.0>
