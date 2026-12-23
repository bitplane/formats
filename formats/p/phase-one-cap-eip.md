---
id: phase-one-cap-eip
name: "Phase One CAP / EIP"
also_known_as: []
kinds: ["camera raw"]
extensions: ["cap", "eip"]
mime_types: []
platforms: []
developers: ["Phase One, Capture One"]
first_released: "~2004"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Phase One CAP / EIP

Two file types from Phase One, a maker of digital camera backs, and its Capture One software. `.cap` is a raw picture from older backs. `.eip` (Enhanced Image Package) packs a raw file together with the settings and lens profiles used on it.

## How to recognise it

An `.eip` file is a ZIP archive, so it begins `50 4B 03 04`. In TrID's 29 examples the first file inside is called `0.IIQ`.

## Versions and variants

| Type | Date | What it is | Source |
|---|---|---|---|
| `.cap` | not found | raw picture | LibRaw |
| `.eip` | April 2009, with Capture One 4.7 | ZIP archive holding an IIQ or TIFF raw file and settings files | [DPReview, archived](https://web.archive.org/web/20150405174025/http://www.dpreview.com/articles/7621185408/phaseonecaptureone47); [ExifTool](https://man.archlinux.org/man/Image::ExifTool::CaptureOne.3pm.en); [Capture One](https://www.captureone.com/blog/eip-file-format-enhanced-image-package) |

PRONOM: [fmt/1856](https://pronom.nationalarchives.gov.uk/fmt/1856), Enhanced Image Package.

## What opens it

| Program | What it does |
|---|---|
| LibRaw | reads the raw files of Phase One backs; an `.eip` has to be unzipped first; no writing |
| ExifTool | reads the settings in `.eip` files, not the picture |
| Capture One | reads and writes `.eip`; the maker's own program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://www.libraw.org/supported-cameras>

## Samples

None recorded yet.

## Original software

- [Capture One](https://en.wikipedia.org/wiki/Capture_One), Windows and macOS

## Related formats

- [IIQ](../i/iiq.md): the raw format inside newer `.eip` files

## Technical specification

The raw files begin like TIFF, with Phase One's own marks after the first eight bytes. The `.eip` archive only wraps files; Capture One says it leaves the raw file unchanged.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [libraw: `src/metadata/identify.cpp`](https://github.com/LibRaw/LibRaw/blob/2dba47617082c23ac149d4840457c468f0f5e632/src/metadata/identify.cpp)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Capture One Enhanced Image Package)
- <https://www.captureone.com/blog/eip-file-format-enhanced-image-package>
