---
id: sinar-captureshop-sti
name: "Sinar CaptureShop STI"
also_known_as: []
kinds: ["camera raw"]
extensions: ["sti"]
mime_types: []
platforms: []
developers: ["Sinar"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "original software", "reverse engineering", "specification"]
---

# Sinar CaptureShop STI

A raw picture format from CaptureShop, the program for Sinar camera backs.

## How to recognise it

No signature was found in the sources read.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | lists `.sti` as a raw format and passes it to its raw library; no writing |
| LibRaw | supports several Sinar backs; `.sti` is not named in its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. ImageMagick's [list of raw formats](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dng.c) gives the name.

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Sinar" and "CaptureShop", which gave only [the read-me of CaptureShop 5.6.3](https://archive.org/details/manualzilla-id-7348662). The maker's [page for downloads](https://www.sinar.swiss/support/downloads/) offers a newer program, CaptureFlow. The web archive's index has no saved program from sinar.ch.

## Related formats

- [TIFF](../t/tiff.md): LibRaw reads some Sinar files through TIFF tags. Whether `.sti` files are among them was not found.

## Technical specification

Not written yet.

## Open questions and notes

- Lists of file endings give `.sti` to StarOffice presentation templates and SampleTank data too.

## Sources

- Date: no source
- [libraw](https://github.com/LibRaw/LibRaw)
- [ImageMagick: `coders/dng.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/dng.c)
