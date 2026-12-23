---
id: siemens-mobile-bmx
name: "Siemens Mobile BMX"
also_known_as: []
kinds: ["raster"]
extensions: ["bmx"]
mime_types: []
platforms: ["Siemens mobile phones"]
developers: ["Siemens"]
first_released: "~2002"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "original software", "reverse engineering", "specification"]
---

# Siemens Mobile BMX

Small moving pictures for some Siemens mobile phones. A file holds four frames, one above the other.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FileInfo: `.bmx`](https://fileinfo.com/extension/bmx): the only description found

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): FileInfo says that a BMP viewer can open the files

## Technical specification

FileInfo says that the file is a bitmap, for example 16x64 pixels for four frames of 16x16. No other source confirms this.

## Open questions and notes

- PNGCrushCS has a reader with this name. Its own notes say that the layout is made up and that files from a phone are not expected to open.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 406
- <https://fileinfo.com/extension/bmx>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SiemensBmx`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SiemensBmx)
