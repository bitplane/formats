---
id: iff-acbm
name: "IFF ACBM (continuous bitmap)"
also_known_as: ["Amiga Contiguous BitMap"]
kinds: ["raster"]
extensions: ["acbm", "iff"]
mime_types: []
platforms: ["Amiga"]
developers: ["Commodore-Amiga"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/301"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# IFF ACBM (continuous bitmap)

ACBM is a kind of [ILBM](../i/ilbm.md) made for programs in AmigaBASIC. It keeps the picture in the same order as the computer's memory, so that a program can load each bit plane with a single read. Carolyn Scheppner of Commodore registered it on 29 May 1986.

## How to recognise it

Files begin with `FORM`, with `ACBM` at offset 8. PRONOM: [x-fmt/301](https://pronom.nationalarchives.gov.uk/x-fmt/301).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| [FFmpeg](https://github.com/FFmpeg/FFmpeg/blob/fac5d38b6a1dabff36d4d5a0211c0c152f187308/libavcodec/iff.c) | reads the unpacked bit planes one after another |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ACBM IFF Amiga Continuous Bitmap](https://wiki.amigaos.net/wiki/ACBM_IFF_Amiga_Continuous_Bitmap): Commodore's registration of 1986, with the purpose and the difference from ILBM
- The ArchiveTeam wiki has a short note under [ILBM](http://fileformats.archiveteam.org/wiki/ILBM)

## Samples

None recorded yet.

## Original software

The registration names three public domain programs in AmigaBASIC that were to appear on the Fish disks: LoadILBM-SaveACBM, LoadACBM and SaveILBM.

## Related formats

- [ILBM](../i/ilbm.md): the main format

## Technical specification

The same as [ILBM](../i/ilbm.md), with the header `BMHD` and the colours `CMAP`, except that the file type is `ACBM` and that the chunk `ABIT` takes the place of `BODY`. `ABIT` holds one whole bit plane after another, from plane 0 to the last. The registration doesn't mention any packing, and RECOIL takes only unpacked data: rows filled up to 16 pixels × height × planes bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ACBM IFF Amiga Continuous Bitmap](https://wiki.amigaos.net/wiki/ACBM_IFF_Amiga_Continuous_Bitmap)
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ILBM)
- [ILBM](http://fileformats.archiveteam.org/wiki/ILBM)
