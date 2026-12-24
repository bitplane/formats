---
id: wild-vision-hawk-v12
name: "Wild Vision Hawk V12 picture"
also_known_as: ["Hawk V12"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: ["Wild Vision"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "documentation"]
---

# Wild Vision Hawk V12 picture

Grey pictures of 512 × 512 pixels from the Hawk V12, a video digitiser by Wild Vision for Acorn computers.

## How to recognise it

Nothing in the file marks it. On RISC OS the file type is &006, which other programs used too. The pixels take 262,144 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): size, number of greys and file type

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Wild Vision Hawk V9 picture](../w/wild-vision-hawk-v9.md): the colour digitiser of the maker

## Technical specification

512 × 512 pixels, not packed, with 256 levels of grey, so one byte per pixel. No header is mentioned.

## Open questions and notes

- Row order and the direction of the grey scale are not described. In the 256 × 256 pictures of the same group ([Archimedes Image Manager picture (AIM)](../a/archimedes-image-manager.md)) 0 is black.
- A list of Acorn file types has &006 for three other programs and not for the Hawk.

## Sources

- Date: no source
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
