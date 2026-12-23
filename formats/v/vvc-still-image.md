---
id: vvc-still-image
name: "VVC still image (VVIC)"
also_known_as: ["VVIC"]
kinds: ["raster"]
extensions: ["vvic"]
mime_types: []
platforms: []
developers: []
first_released: "2022"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "specification"]
---

# VVC still image (VVIC)

Still pictures packed with the video standard VVC (H.266) and kept in a [HEIF](../h/heif.md) file.

## How to recognise it

The files are HEIF files, so the text `ftyp` stands at byte 4. The extension is `.vvic`. No signature of its own was found.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| VVC | 6 July 2020 | The video standard is approved | [Wikipedia: VVC](https://en.wikipedia.org/wiki/Versatile_Video_Coding) |
| HEIF, second edition | 2022 | Annex L of ISO/IEC 23008-12 says how to store VVC pictures | [Wikipedia: HEIF](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format) |

## What opens it

| Program | What it does |
|---|---|
| libheif | reads (with vvdec or FFmpeg) and writes (with vvenc or uvg266) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [HEIF](../h/heif.md): the file around the picture
- [AVC still in HEIF](../a/avci-avc-still-in-heif.md): the same with an older video standard

## Technical specification

Not written yet.

## Open questions and notes

- The date is that of the HEIF edition that describes these files. The video standard is from 2020.
- The ISO text has to be bought, so no layout is given here.

## Sources

- Date: <https://en.wikipedia.org/wiki/Versatile_Video_Coding>
- <https://raw.githubusercontent.com/strukturag/libheif/master/README.md>
- [Wikipedia: HEIF](https://en.wikipedia.org/wiki/High_Efficiency_Image_File_Format)
