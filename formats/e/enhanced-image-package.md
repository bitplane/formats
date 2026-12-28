---
id: enhanced-image-package
name: "Enhanced Image Package (EIP)"
also_known_as: ["Phase One EIP", "Capture One Enhanced Image Package"]
kinds: ["camera raw"]
extensions: ["eip"]
mime_types: []
platforms: []
developers: ["Phase One"]
first_released: "2009"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: ["fmt/1856"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Enhanced Image Package (EIP)

A package made by Phase One's Capture One software. It holds a raw picture together with the settings and lens profiles used on it, so that both can be moved in one file.

## How to recognise it

A ZIP archive, so it begins `50 4B 03 04`. In TrID's 29 examples the first file inside is called `0.IIQ`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| EIP | April 2009, with Capture One 4.7 | first version | [DPReview, archived](https://web.archive.org/web/20150405174025/http://www.dpreview.com/articles/7621185408/phaseonecaptureone47) |

PRONOM: [fmt/1856](https://pronom.nationalarchives.gov.uk/fmt/1856).

## What opens it

| Program | What it does |
|---|---|
| Capture One | reads and writes; the maker's own program |
| ExifTool | reads the settings, not the picture |
| any ZIP program | takes out the files inside |
| LibRaw | reads the raw file inside, once it has been unzipped |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Capture One: the EIP file format](https://www.captureone.com/blog/eip-file-format-enhanced-image-package): what it is for
- [ExifTool: CaptureOne](https://man.archlinux.org/man/Image::ExifTool::CaptureOne.3pm.en): the files inside

## Samples

None found yet.

## Original software

- [Capture One](https://en.wikipedia.org/wiki/Capture_One), Windows and macOS; writes the format
- [Capture One for the Mac](https://archive.org/details/capture-one-mac), versions 3.7.9 to 15, disk images

## Related formats

- [IIQ](../i/iiq.md): the raw format usually inside
- [TIFF](../t/tiff.md): older raw files inside can have the extension `.tif`

## Technical specification

A ZIP archive with an IIQ or TIFF raw file and settings files. Capture One says that it leaves the raw file unchanged.

## Open questions and notes

None recorded yet.

## Sources

- Date: [DPReview, archived](https://web.archive.org/web/20150405174025/http://www.dpreview.com/articles/7621185408/phaseonecaptureone47)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Capture One Enhanced Image Package)
- <https://www.captureone.com/blog/eip-file-format-enhanced-image-package>
- [ExifTool: CaptureOne](https://man.archlinux.org/man/Image::ExifTool::CaptureOne.3pm.en)
