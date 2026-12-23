---
id: iff-pbm
name: "IFF PBM (DeluxePaint PC)"
also_known_as: []
kinds: ["raster"]
extensions: ["lbm", "bbm"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffPBM"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# IFF PBM (DeluxePaint PC)

PBM is the DOS cousin of the Amiga's [ILBM](../i/ilbm.md) format. Each pixel has its own byte, which suits the VGA screens of PCs. It is not the PBM format of Netpbm.

## How to recognise it

Files begin with `FORM`, with `PBM ` (with a space) at offset 8.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | decodes the picture |
| RECOIL | decodes the picture: 8 bits per pixel; read only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- The ArchiveTeam wiki has a short note under [ILBM](http://fileformats.archiveteam.org/wiki/ILBM)

## Samples

None recorded yet.

## Original software

- Deluxe Paint for DOS (not looked for)

## Related formats

- [ILBM](../i/ilbm.md): the main format

## Technical specification

The same chunks as ILBM. The picture in `BODY` has one byte per pixel, plain or packed in the same way as ILBM.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/libavformat/iff.c>
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Packed Bitmap)
