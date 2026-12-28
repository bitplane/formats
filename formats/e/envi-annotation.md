---
id: envi-annotation
name: "ENVI annotation (ANN, ANZ)"
also_known_as: []
kinds: ["vector", "scientific or geospatial"]
extensions: ["ann", "anz"]
mime_types: []
platforms: ["Windows"]
developers: ["NV5 Geospatial"]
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
needs: ["date", "samples", "specification"]
---

# ENVI annotation (ANN, ANZ)

Labels, arrows and shapes laid over a satellite picture in ENVI.

## How to recognise it

`.anz` files start with `TESS`. This is TrID's rule, made from 6 files, and nothing else confirms it.

## Versions and variants

- `.ann`: the older kind. Today's ENVI reads it, but leaves out scale bars, colour ramps, map keys, declination arrows and plots.
- `.anz`: the kind that ENVI saves now.

## What opens it

| Program | What it does |
|---|---|
| ENVI (closed) | the original program |

## Documentation

- [Work with annotations](https://www.nv5geospatialsoftware.com/docs/WorkWithAnnotations.html)
- [Supported file formats](https://www.nv5geospatialsoftware.com/docs/BackgroundSupportedFileFormats.html): lists what is read from `.ann`
- [ENVIAnnotationSet::Save](https://www.nv5geospatialsoftware.com/docs/ENVIAnnotationSet__Save.html)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)

## Samples

None recorded yet.

## Original software

- [ENVI 3.1](https://archive.org/details/1998-envi-31), Research Systems, 1998, for Windows
- [ENVI 4.5](https://archive.org/details/envi-45), April 2008, for Windows

None of them was opened for this page.

## Related formats

- [ENVI labelled raster](../e/envi-labelled-raster.md): the pictures of the same program

## Technical specification

No description was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Work with annotations](https://www.nv5geospatialsoftware.com/docs/WorkWithAnnotations.html)
- [Supported file formats](https://www.nv5geospatialsoftware.com/docs/BackgroundSupportedFileFormats.html)
- [ENVIAnnotationSet::Save](https://www.nv5geospatialsoftware.com/docs/ENVIAnnotationSet__Save.html)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist.html)
