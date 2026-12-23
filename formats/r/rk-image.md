---
id: rk-image
name: "RK Image"
also_known_as: []
kinds: ["raster"]
extensions: ["rki"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced"
registry_ids:
  just_solve: "RK Image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# RK Image

RK Image is an experimental special-purpose compressed file format, and associated software, developed by Malcolm Taylor.

Only certain kinds of image files can be compressed, mainly a certain class of [TGA](../t/tga.md) files. Some versions also support [BMP](../b/bmp.md) and/or [Sun Raster](../s/sun-raster.md).

It was intended to be incorporated into the [RK](https://fileformats.archiveteam.org/wiki/RK) archiving software in some capacity, and that may well have happened: The RK change log says: "New to v1.03.1a: ... New compression algorithm added for 8bit TGA and BMP files."

## How to recognise it

Files are observed to start with ASCII "`RKIM`".

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [RK image compressor v1.06](https://www.sac.sk/download/pack/rkim106.zip) (for Windows console)

## Documentation

### More links

- [2005 archive of website](https://web.archive.org/web/20050207083628/<http://rksoft.virtualave.net/rkim.html)>

## Samples

None recorded yet.

## Original software

- RK Image; not stated
- Best starting point available: nothing found yet
- Remark: the RKIVE item on archive.org is a file packer; no picture support is stated

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- appears in a 2012 compression benchmark as rkim
- Other work: PNGCrushCS open issue #580 (RK Image (RKI))

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/RK_Image>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RK_Image), CC0
- <https://imagecompression.info/gralic/LPCB-Sept2012.html>
