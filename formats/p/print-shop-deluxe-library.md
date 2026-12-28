---
id: print-shop-deluxe-library
name: "Print Shop Deluxe library"
also_known_as: []
kinds: ["vector"]
extensions: ["psg", "pbk", "pbr", "pcg", "prg"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Broderbund"]
first_released: "<=1992"
date_basis: "sourced limit: the file date of a library"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printShopDeluxeGraphicsLibrary"]
opened_by: "original software"
status: researched
needs: ["date", "specification", "reverse engineering", "documentation"]
---

# Print Shop Deluxe library

A library of drawings for The Print Shop Deluxe, a program by Broderbund for making cards, signs and banners.

## How to recognise it

Begins `PSDeluxe.PSG` (TrID, from 6 files). Other Print Shop Deluxe files begin the same way with another extension, such as `PSDeluxe.pdg` for greeting cards or `PSDELUXE.FNT` for fonts.

## Versions and variants

| Version | PRONOM |
|---|---|
| Print Shop Deluxe 1-4 | listed as the earlier version |
| Print Shop Deluxe 5-6, a different layout | [fmt/1299](https://pronom.nationalarchives.gov.uk/fmt/1299) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| The Print Shop Deluxe (DOS, Windows, closed) | the original program |
| dexvert | recognises it only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [The Print Shop Deluxe, CD of 1995](https://archive.org/details/psdeluxe-cd), in `PSDWIN/LIBS`: 18 `.psg`, such as [ANIMALS.PSG](https://archive.org/download/psdeluxe-cd/PSDELUXE_CD.ISO/PSDWIN%2FLIBS%2FANIMALS.PSG) (132,490 bytes); [PSD.PBK](https://archive.org/download/psdeluxe-cd/PSDELUXE_CD.ISO/PSDWIN%2FLIBS%2FPSD.PBK), [PSD.PBR](https://archive.org/download/psdeluxe-cd/PSDELUXE_CD.ISO/PSDWIN%2FLIBS%2FPSD.PBR) and [PSD.PCG](https://archive.org/download/psdeluxe-cd/PSDELUXE_CD.ISO/PSDWIN%2FLIBS%2FPSD.PCG) (53,116 bytes, 11 October 1992); and two `.prg`

## Original software

- [The Print Shop Deluxe 1.2](https://archive.org/details/psdeluxe-12) (1993), DOS
- [The Print Shop Deluxe CD Ensemble](https://archive.org/details/broderbund-the-print-shop-deluxe-cd-ensemble-with-clip-pix-1994-07-english-cd) (1994), with a user guide
- [The Print Shop Deluxe, CD of 1995](https://archive.org/details/psdeluxe-cd), Windows
- [The Print Shop Deluxe III](https://archive.org/details/PSDWIN), Windows
- "Export Print Shop Deluxe Format" (1993), a DOS utility to export graphics; what it writes is not stated
- Whether it writes libraries was not checked

## Related formats

- [Print Shop GS graphic](../p/print-shop-gs-graphic.md): pictures for the Apple IIGS version

## Technical specification

Not published. dexvert's author made a program that takes the drawings out, but could not work out the drawing commands.

## Open questions and notes

None recorded yet.

## Sources

- Date and samples: file list of [the CD of 1995](https://archive.org/details/psdeluxe-cd)
- [dexvert: `src/format/image/printShopDeluxeGraphicsLibrary.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/printShopDeluxeGraphicsLibrary.js)
- <https://pronom.nationalarchives.gov.uk/fmt/1299>
- <https://archive.org/details/psdeluxe-12>
- <https://archive.org/details/EXPORT_ZIP>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (The Print Shop Deluxe Graphics library)
