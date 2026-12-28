---
id: xyzprinting-3w
name: "XYZprinting print file (3W)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["3w"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["XYZprinting"]
first_released: "<=2015"
date_basis: "sourced limit: the first program that takes the newer files apart is from May 2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# XYZprinting print file (3W)

The print files of XYZprinting for its da Vinci 3D printers. Inside are plain commands for the printer (G-code), as other printers use them, but locked with a fixed key, so that only the maker's program can prepare a print. The oldest files were not locked: they are G-code in Base64.

## How to recognise it

The newer files begin with the 12 letters `3DPFNKG13WTW`.

## Versions and variants

| Kind | What it is |
|---|---|
| oldest | G-code as Base64 text, no mark |
| version 2 | encrypted, 12-letter mark |
| version 5 | the same with two more fields; for newer printers |

Versions 2 and 5 can both hold the body as a packed ZIP archive or as plain text. Some files of version 5, made with the program XYZmaker, have a header that is not encrypted.

## What opens it

| Program | What it does |
|---|---|
| miniMover | converts to and from G-code, and sends files to the printers |
| decrypt-xyz3w | turns newer files into a ZIP with G-code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Reader and writer, with comments: [xyzv3.cpp](https://github.com/reality-boy/miniMover/blob/e7da9d3a343c072f354a74688558b7bd68fba03d/miniMoverLib/xyzv3.cpp)
- What miniMover can do, with a list of printers: [README.md](https://github.com/reality-boy/miniMover/blob/e7da9d3a343c072f354a74688558b7bd68fba03d/docs/README.md)
- About the older and newer files: [decrypt-xyz3w](https://github.com/tai/decrypt-xyz3w/blob/fa9533510ffcf3d3cc0cfbe1d50356147eb8d9e8/README.md)

## Samples

None recorded yet.

## Original software

- [XYZware Pro 1.1.28.1](https://archive.org/details/xyzware-pro-v-1.1.28.1), XYZprinting, Windows, for the da Vinci 1.0 Pro
- [XYZmaker Suite 1.1.5](https://archive.org/details/xyzmaker-suite-1.1.5-1-b-14690), XYZprinting, Windows

The maker's old web address, xyzprinting.com, now shows another site.

## Related formats

- [MakerBot S3G and X3G toolpath](../m/makerbot-s3g-x3g.md) and [FlashForge print file (GX)](../f/flashforge-gx.md) are print files of other makers.

## Technical specification

Numbers take 4 bytes with the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | `3DPFNKG13WTW` |
| 12 | 1 | 1, meaning not known |
| 13 | 1 | version, 2 or 5 |
| 14 | 2 | zero |
| 16 | 4 | distance from the next byte to the mark below, a |
| 20 | a | zeros |
|  | 8 | `TagEa128`: the body is a ZIP archive; `TagEJ256`: the body is text |
|  | 4 | only in version 5: length of the header |
|  | 4 | distance from the next byte to the header, b |
|  | 4 | only in version 5: 1, meaning not known |
|  | 4 | checksum of the body |

The distance b counts from the byte after it, so the fields behind it lie inside. The header follows, then zeros up to byte 8192 (2000 hex), where the body begins.

**Header and body** are encrypted with AES. The header repeats the comments at the start of the G-code, such as the time and the material. A ZIP body is encrypted in pieces: each piece of 8192 bytes becomes 8208, and each starts anew. The other kind of body is encrypted without a link between its blocks.

The key is the same for all files. The header and a ZIP body use the 16 letters `@xyzprinting.com`, with a starting value of 16 zero bytes. The other kind of body uses the same text twice, 32 letters. Both stand in [xyzv3.cpp](https://github.com/reality-boy/miniMover/blob/e7da9d3a343c072f354a74688558b7bd68fba03d/miniMoverLib/xyzv3.cpp).

**The checksum** uses the usual table of CRC-32, but the author of miniMover notes that the result differs from the usual one.

## Open questions and notes

- [XYZware User Manual](https://archive.org/details/manualzilla-id-5844467) at the Internet Archive tells about the maker's program. It was not read for this page.

## Sources

- [xyzv3.cpp](https://github.com/reality-boy/miniMover/blob/e7da9d3a343c072f354a74688558b7bd68fba03d/miniMoverLib/xyzv3.cpp)
- [README.md](https://github.com/reality-boy/miniMover/blob/e7da9d3a343c072f354a74688558b7bd68fba03d/docs/README.md)
- [decrypt-xyz3w](https://github.com/tai/decrypt-xyz3w/blob/fa9533510ffcf3d3cc0cfbe1d50356147eb8d9e8/README.md)
