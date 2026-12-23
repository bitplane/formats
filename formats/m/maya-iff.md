---
id: maya-iff
name: "Maya IFF"
also_known_as: []
kinds: ["raster"]
extensions: ["iff", "tdi"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Maya IFF"
  pronom: ["fmt/1169"]
  wikidata: []
  loc: []
  dexvert: ["mayaIFF"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Maya IFF

Maya IFF is a raster image file format associated with Autodesk Maya graphics software, originally developed by Alias Systems. It uses a variant of the [IFF](https://fileformats.archiveteam.org/wiki/IFF) container format.

It may also be known as TDI Explore (Thompson Digital Image) format.

## How to recognise it

Some or all Maya IFF files contain ASCII strings "`FOR4`", "`CIMG`", and "`BMHD`" near the beginning of the file.

Names other tools give it: `Alias Maya Image File`, `Maya IFF bitmap`, `Maya/TDI Explore :tdi:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Maya IFF Image File | not given | [fmt/1169](https://pronom.nationalarchives.gov.uk/fmt/1169) |

## What opens it

| Program | What it does |
|---|---|
| OIIO | decodes the picture: tiled files with colour and depth; files without tiles refused |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [Autodesk Maya](https://en.wikipedia.org/wiki/Autodesk_Maya)
- [Autodesk Maya web site](http://www.autodesk.com/products/autodesk-maya/overview)

## Samples

- [dexvert samples: mayaIFF](https://sembiance.com/fileFormatSamples/image/mayaIFF/)

## Original software

None recorded yet.

## Related formats

- [Maya scene](https://fileformats.archiveteam.org/wiki/Maya_scene)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Maya_IFF), CC0
- [oiio: `src/iff.imageio/iffinput.cpp`](https://github.com/AcademySoftwareFoundation/OpenImageIO/blob/3aa2025971b79c644a14ff031d049bf1a44dbd5b/src/iff.imageio/iffinput.cpp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 144
