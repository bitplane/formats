---
id: rk-image
name: "RK Image"
also_known_as: []
kinds: ["raster"]
extensions: ["rki"]
mime_types: []
platforms: []
developers: ["Malcolm Taylor"]
first_released: "<=1999"
date_basis: "sourced"
registry_ids:
  just_solve: "RK Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["versions", "specification", "samples", "reverse engineering"]
---

# RK Image

A lossless packer for pictures by Malcolm Taylor, made as an experiment. It takes certain [TGA](../t/tga.md) files, and some versions also [BMP](../b/bmp.md) and [Sun Raster](../s/sun-raster.md).

## How to recognise it

Begins with the text `RKIM`. The extension is `.rki`. A test in 2012 used `.rkx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [RK Image compressor 1.06](https://www.sac.sk/download/pack/rkim106.zip) (Windows) | the owner's own program; packs and unpacks |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

None found on the file.

- [Website in 2005](https://web.archive.org/web/20050207083628/http://rksoft.virtualave.net/rkim.html) (archived copy)
- [Test of lossless packers](https://imagecompression.info/gralic/LPCB-Sept2012.html), September 2012: with speed and size

## Samples

None recorded yet.

## Original software

- [RK Image compressor 1.06](https://www.sac.sk/download/pack/rkim106.zip): a command for Windows; it writes this format

## Related formats

None recorded yet.

## Technical specification

Not known.

## Open questions and notes

- The same author's packer RK later got a method for 8-bit TGA and BMP files, according to its list of changes as given by the [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RK_Image). Whether it is the same method is not known.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RK_Image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RK_Image), CC0
- <https://imagecompression.info/gralic/LPCB-Sept2012.html>
- <https://web.archive.org/web/20050207083628/http://rksoft.virtualave.net/rkim.html>
