---
id: gould-scanner-image
name: "Gould scanner image"
also_known_as: []
kinds: ["raster"]
extensions: ["gould"]
mime_types: []
platforms: []
developers: ["Gould"]
first_released: "<=1990"
date_basis: "estimate, with a sourced limit of <=1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software"]
---

# Gould scanner image

The file format of a scanner by Gould. It is known only from a small converter written in 1990.

## How to recognise it

No signature. The header is 512 bytes, or a multiple of it.

## Versions and variants

The header has two places for the sizes, called old and new in Netpbm's source.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `gouldtoppm` | converts to PPM |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: gouldtoppm](https://netpbm.sourceforge.net/doc/gouldtoppm.html)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Gould" together with "scanner". The web archive's index did not answer for the maker's site, gould.com.

## Related formats

None recorded yet.

## Technical specification

From Netpbm: little-endian. The header has the number of lines, the bytes per line, the bits per pixel (1, 2, 4 or 8), and the number of 512-byte header blocks. If the first two are zero, larger numbers follow at offset 12.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [Netpbm: gouldtoppm](https://netpbm.sourceforge.net/doc/gouldtoppm.html) and its [source](https://sourceforge.net/p/netpbm/code/HEAD/tree/trunk/converter/ppm/gouldtoppm.c)
