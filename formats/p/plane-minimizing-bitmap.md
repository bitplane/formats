---
id: plane-minimizing-bitmap
name: "Plane Minimizing Bitmap (PMBC)"
also_known_as: []
kinds: ["raster"]
extensions: ["pmbc"]
mime_types: []
platforms: ["Amiga"]
developers: ["Black Belt Systems"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["planeMinimizingBitmap"]
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "samples", "original software", "reverse engineering"]
---

# Plane Minimizing Bitmap (PMBC)

A lossless format for 24-bit pictures by Black Belt Systems, made for their Amiga programs Imagemaster and Image Professional.

## How to recognise it

Begins `PMBC` (TrID, from 3 files).

## Versions and variants

The maker said in 1991 that the format could still change without notice. No versions are recorded.

## What opens it

No open reader for the full picture was found.

## Documentation

- [AmigaOS wiki: PMBC IFF High-color Image Format](https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format): an announcement by the maker, with no layout

## Samples

- TrID's definition was made from 3 files

## Original software

- Imagemaster; Amiga
- Where: Imagemaster entries exist on Aminet (demo or add-ons, not opened)
- Exports: the program also writes 24-bit IFF, which the announcement compares it with
- Best starting point available: nothing found yet
- Remark: Aminet entries are a demo or add-ons, not opened

## Related formats

- [ILBM](../i/ilbm.md): the 24-bit kind is what the maker compared it with

## Technical specification

Not published; the maker called it proprietary. The announcement says it stores 24-bit colour with either 8 bits of alpha or a 1-bit mask, and that it was not yet inside an IFF file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [AmigaOS wiki: PMBC](https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format), notice of 1 December 1991 says it is available now
- <https://wiki.amigaos.net/wiki/PMBC_IFF_High-color_Image_Format>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Plane Minimizing Bitmap Compression bitmap)
- <https://aminet.net/search?query=imagemaster>
