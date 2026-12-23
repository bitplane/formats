---
id: print-shop-deluxe-library
name: "Print Shop Deluxe library"
also_known_as: []
kinds: ["vector"]
extensions: ["psg", "pbk", "pbr", "pcg", "prg"]
mime_types: []
platforms: ["DOS, Windows"]
developers: ["Broderbund"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1993"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["printShopDeluxeGraphicsLibrary"]
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# Print Shop Deluxe library

A library of drawings for The Print Shop Deluxe, a program by Broderbund for making cards, signs and banners.

## How to recognise it

Begins `PSDeluxe.PSG` (TrID, from 6 files). Other Print Shop Deluxe files begin the same way with another extension, such as `PSDeluxe.pdg` for greeting cards.

## Versions and variants

| Version | PRONOM |
|---|---|
| Print Shop Deluxe 1-4 | listed as the earlier version |
| Print Shop Deluxe 5-6, a different layout | [fmt/1299](https://pronom.nationalarchives.gov.uk/fmt/1299) |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | recognises it only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

- The Print Shop Deluxe 1.2 (1993); DOS; full program; the format owner's own
- Where: The Print Shop Deluxe 1.2 for DOS on archive.org
- Exports: "Export Print Shop Deluxe Format" (1993), a DOS utility to export graphics; what it writes is not stated
- Best starting point available: only a viewer or converter
- Remark: whether it writes libraries was not checked

## Related formats

- [Print Shop GS graphic](../p/print-shop-gs-graphic.md): pictures for the Apple IIGS version

## Technical specification

Not published. dexvert's author made a program that takes the drawings out, but could not work out the drawing commands.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://archive.org/details/EXPORT_ZIP>
- [dexvert: `src/format/image/printShopDeluxeGraphicsLibrary.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/printShopDeluxeGraphicsLibrary.js)
- <https://pronom.nationalarchives.gov.uk/fmt/1299>
- <https://archive.org/details/psdeluxe-12>
- <https://archive.org/details/EXPORT_ZIP>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (The Print Shop Deluxe Graphics library)
