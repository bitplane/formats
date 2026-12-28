---
id: eso-midas-bdf
name: "ESO-MIDAS image"
also_known_as: ["Bulk Data Frame", "MIDAS image"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["bdf"]
mime_types: []
platforms: ["Unix", "Linux"]
developers: ["European Southern Observatory"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "specification", "samples", "MIME type"]
---

# ESO-MIDAS image

The own image format of MIDAS, a system of the European Southern Observatory for astronomical pictures. A file is called a bulk data frame. It holds the pixels and also the descriptors, which are named values like the keywords of a [FITS](../f/flexible-image-transport-system.md) header. A file can also have descriptors and no pixels.

## How to recognise it

The extension is `.bdf`, which MIDAS adds by itself. Font files for the X Window System have the same extension; they start with `STARTFONT` or `COMMENT`. No signature is known here.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ESO-MIDAS](https://www.eso.org/sci/software/esomidas/) | the original system |

## Documentation

- [MIDAS User's Guide: data structures](https://www.eso.org/sci/software/esomidas/doc/user/18NOV/vola/node25.html): images, tables and descriptors
- [MIDAS Environment: file types](https://www.eso.org/sci/software/esomidas/doc/env/node7.html) and [descriptors](https://www.eso.org/sci/software/esomidas/doc/env/node50.html): the extension and the names of descriptors, for programmers

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Flexible Image Transport System](../f/flexible-image-transport-system.md): MIDAS also works with FITS files

## Technical specification

Not described in the sources opened here.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [MIDAS User's Guide: data structures](https://www.eso.org/sci/software/esomidas/doc/user/18NOV/vola/node25.html)
- [MIDAS Environment: file types](https://www.eso.org/sci/software/esomidas/doc/env/node7.html)
- [descriptors](https://www.eso.org/sci/software/esomidas/doc/env/node50.html)
