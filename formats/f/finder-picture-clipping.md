---
id: finder-picture-clipping
name: "Finder picture clipping"
also_known_as: ["pictClipping", "Picture clipping"]
kinds: ["raster and vector", "document, catalogue or container"]
extensions: ["pictClipping"]
mime_types: []
platforms: ["Classic Mac OS", "macOS"]
developers: ["Apple"]
first_released: ""
date_basis: "no source"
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

# Finder picture clipping

The file that the Macintosh Finder makes when a picture is dragged from a program to the desktop. It holds the picture several times, once in each form that the program offered, such as PICT, TIFF or PDF. Text clippings (`.textClipping`) are built the same way.

## How to recognise it

The ending `.pictClipping`. Newer files begin with `bplist00`, the mark of a binary property list, and that list has the keys `UTI-Data` and `OSType-Data`. Older ones have an empty data part, with everything in the resource fork.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Resource fork only | All forms of the picture are resources; the data part is empty | [The Eclectic Light Company](https://eclecticlight.co/2019/03/05/clipping-files-copying-through-the-finder/) |
| Resource fork and property list | The same data is also in the data part of the file | [The Eclectic Light Company](https://eclecticlight.co/2019/03/05/clipping-files-copying-through-the-finder/) |

## What opens it

| Program | What it does |
|---|---|
| macOS Finder | shows and makes them |
| [pictclipping-quicklook](https://github.com/demiurge28/pictclipping-quicklook/blob/a4dc85b57ee9b84f8dde243597d8a109b4ac480c/Shared/PictClippingParser.swift) | a preview plug-in for newer macOS, with source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Clipping files: copying through the Finder](https://eclecticlight.co/2019/03/05/clipping-files-copying-through-the-finder/): what is in the two parts of a text clipping and a picture clipping, 2019.
- [PictClippingParser.swift](https://github.com/demiurge28/pictclipping-quicklook/blob/a4dc85b57ee9b84f8dde243597d8a109b4ac480c/Shared/PictClippingParser.swift): the order in which one reader looks for a usable form.

## Samples

None recorded yet.

## Original software

- A part of macOS.

## Related formats

- [PICT](../p/pict.md), [TIFF](../t/tiff.md) and [PDF](../p/pdf.md), the forms usually found inside.

## Technical specification

**Data part.** An Apple binary property list whose top level is a dictionary:

| Key | Value |
| --- | --- |
| `UTI-Data` | Dictionary: name of a data type, such as `public.tiff`, to the bytes of the picture in that form |
| `OSType-Data` | The same, with the older four-letter type names as keys |

Each value is a complete picture in its own format. The article found `com.apple.pict` and `public.tiff` in a clipping made from a JPEG picture. The preview plug-in takes the first that it finds of `public.tiff`, `public.png`, `public.jpeg`, `com.adobe.pdf` and `com.apple.pict`; a note in its source says that real clippings often hold PDF.

**Resource fork.** One resource for each form. On newer macOS the fork is kept as the extended attribute `com.apple.ResourceFork`. It is easily lost when the file is copied to another system; an old clipping is then empty.

## Open questions and notes

- The preview plug-in doesn't take the resource fork apart. It searches it for the first bytes of a TIFF file.

## Sources

- Date: no source
- [Clipping files: copying through the Finder](https://eclecticlight.co/2019/03/05/clipping-files-copying-through-the-finder/)
- [PictClippingParser.swift](https://github.com/demiurge28/pictclipping-quicklook/blob/a4dc85b57ee9b84f8dde243597d8a109b4ac480c/Shared/PictClippingParser.swift)
