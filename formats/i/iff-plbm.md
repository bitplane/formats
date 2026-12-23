---
id: iff-plbm
name: "IFF PLBM (planar bitmap)"
also_known_as: []
kinds: ["raster"]
extensions: ["plbm"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffPlanarBitmap"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "original software", "reverse engineering"]
---

# IFF PLBM (planar bitmap)

An old Amiga picture format that came before [ILBM](../i/ilbm.md), according to TrID.

## How to recognise it

Files begin with `FORM`, with `PLBMBMHD` at offset 8 (TrID, from 20 files).

## Versions and variants

None were found.

## What opens it

No open reader for the full picture was found.

## Documentation

None found yet.

## Samples

- TrID's definition was made from 20 files

## Original software

None found yet.

## Related formats

- [ILBM](../i/ilbm.md): the later format

## Technical specification

Not written yet.

## Open questions and notes

RECOIL's reader for ILBM does not accept the name `PLBM`. The data may be ILBM under another name, but this was not checked.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Planar Bitmap)
- [recoil: `recoil.fu` line 15935](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L15935)
