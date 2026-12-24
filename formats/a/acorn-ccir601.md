---
id: acorn-ccir601
name: "CCIR 601 picture (Acorn, type &601)"
also_known_as: ["CCIR601"]
kinds: ["raster", "video"]
extensions: []
mime_types: []
platforms: ["RISC OS"]
developers: []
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
needs: ["date", "samples", "documentation", "original software"]
---

# CCIR 601 picture (Acorn, type &601)

One field of a digital television picture as plain samples, with RISC OS file type &601. CCIR 601 is the television standard whose sampling it follows.

## How to recognise it

Nothing in the file marks it. Two bytes per pixel give 414,720 bytes for PAL and 349,920 for NTSC.

## Versions and variants

| Television system | Size |
|---|---|
| PAL | 720 × 288 |
| NTSC | 720 × 243 |

## What opens it

| Program | What it does |
|---|---|
| ChangeFSI (Acorn) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats): sizes and sampling

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Abekas YUV](../a/abekas-yuv.md): raw frames with the same sampling and both fields
- [YUV](../y/yuv.md): other raw files with brightness and colour

## Technical specification

The file has one field, which is every second line of the full picture, so a pixel is drawn half as wide as it is high. Samples are YUV 4:2:2: every pixel has its own brightness, and two pixels share the two colour values. The order of the samples and their range are not described. With 8 bits per sample a pixel takes two bytes on average.

## Open questions and notes

- The number of bits per sample isn't stated; the lengths above assume 8.

## Sources

- Date: no source
- [Unofficial Acorn file type list](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
- [ChangeFSI formats](https://4corn.co.uk/archive/acornftp/riscos3/36/36DiscImage/Utilities/!ChangeFSI/Documents/Formats)
