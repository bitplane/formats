---
id: iff-plbm
name: "IFF PLBM (planar bitmap)"
also_known_as: []
kinds: ["raster"]
extensions: ["plbm"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "<=1985"
date_basis: "sourced limit: the date of the IFF standard, which reserves the name"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffPlanarBitmap"]
opened_by: "nothing found"
status: researched
needs: ["developer", "documentation", "specification", "original software", "reverse engineering"]
---

# IFF PLBM (planar bitmap)

An old Amiga picture format that came before [ILBM](../i/ilbm.md), according to TrID. The first IFF standard, of January 1985, reserves the name, and later lists call it obsolete.

## How to recognise it

Files begin with `FORM`, with `PLBMBMHD` at offset 8 (TrID, from 20 files).

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

## Documentation

No description was found. Two lists have the name only:

- [IFF FORM and Chunk Registry](https://wiki.amigaos.net/wiki/IFF_FORM_and_Chunk_Registry): "EA IFF 85 reserved obsolete name"
- [Amiga ROM Kernel Reference Manual, 1989](https://archive.org/details/amiga-rom-kernel-reference-manual-v-1.3): the IFF standard, and a list of November 1988 with `PLBM` among the names that the first standard reserved

## Samples

- TrID's definition was made from 20 files

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker.

## Related formats

- [ILBM](../i/ilbm.md): the later format

## Technical specification

Not written yet.

## Open questions and notes

RECOIL's reader for ILBM does not accept the name `PLBM`. The data may be ILBM under another name, but this was not checked.

## Sources

- Date: [Amiga ROM Kernel Reference Manual, 1989](https://archive.org/details/amiga-rom-kernel-reference-manual-v-1.3)
- [IFF FORM and Chunk Registry](https://wiki.amigaos.net/wiki/IFF_FORM_and_Chunk_Registry)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Planar Bitmap)
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
