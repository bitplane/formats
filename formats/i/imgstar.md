---
id: imgstar
name: "ImgStar"
also_known_as: []
kinds: ["raster"]
extensions: ["flt", "cpx"]
mime_types: []
platforms: []
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "ImgStar"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# ImgStar

IMG*, or ImgStar, is an image processing toolkit developed by Simon A. J. Winder.

It uses the [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats), supplemented by its own custom formats that support higher precision and floating-point samples.

## How to recognise it

ImgStar's custom file formats begin with one of the following ASCII signatures:
 ILibLong
 ILibRawLong
 ILibFloat
 ILibRawFloat
 ILibDouble
 ILibRawDouble
 ILibComplex
 ILibRawComplex
 ILibPolar 
 ILibRawPolar

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImgStar toolkit (original program, source published, 1994) | decodes the picture: its converters turn the float, complex and colour forms into PGM and PPM; every form is described in its README; the licence text was not read |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- ImgStar
  - <http://ftp.funet.fi/index/graphics/packages/imgstar/>
  - [Simon A. J. Winder's ImgStar Toolset](http://jimsun.linxnet.com/ImgStar.html)

## Documentation

- Notes: section 6 of the README describes all ten forms

## Samples

None recorded yet.

## Original software

- Where: no copy found by title on archive.org

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #726 (ImgStar (IMG*) high-precision formats)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ImgStar>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ImgStar), CC0
- <https://mirrors.nic.funet.fi/pub/graphics/packages/imgstar/imgstar.README>
- <https://mirrors.nic.funet.fi/pub/graphics/packages/imgstar/imgstar.README> data/p3/obtain/hits.json
