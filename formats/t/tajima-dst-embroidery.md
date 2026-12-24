---
id: tajima-dst-embroidery
name: "Tajima DST embroidery"
also_known_as: []
kinds: ["vector"]
extensions: ["dst"]
mime_types: []
platforms: []
developers: ["Tajima"]
first_released: "~1985"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["tajimaStich"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Tajima DST embroidery

A pattern for an embroidery machine, stored stitch by stitch. It is named after Tajima, a maker of such machines.

## How to recognise it

The file starts with `LA:` and the name of the pattern. `ST:` follows at 20 and `CO:` at 31.

## Versions and variants

None recorded. Wilcom's [Web API](https://wilcom.com/web-api/developers/guide) gives more files beside a `.dst`: `.dgt`, a small picture of the design, `.lt0`, with information for [TBF](../t/tajima-tbf-embroidery.md), and a `.bmp` with extra data for Tajima's chenille machines. The first two are described with TBF.

## What opens it

| Program | What it does |
|---|---|
| pyembroidery (open source, Python) | reads and writes; Ink/Stitch uses it |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: own claims: written files checked with pyembroidery |
| konvertor (run by dexvert, win7) | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Tajima Ternary](https://community.kde.org/Projects/Liberty/File_Formats/Tajima_Ternary): the layout, from the KDE Liberty project
- [pyembroidery: `DstReader.py`](https://github.com/EmbroidePy/pyembroidery/blob/main/pyembroidery/DstReader.py)

## Samples

- [dexvert samples: tajimaStich](https://sembiance.com/fileFormatSamples/image/tajimaStich/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The header has 512 bytes of text: the name, the number of stitches, the number of colour changes and the size in tenths of a millimetre. Each stitch then takes three bytes. Their bits add or subtract 1, 3, 9, 27 and 81 tenths of a millimetre in each direction, so one stitch can move up to 12.1 mm. Other bits mark a jump, a colour change and the end. The colours themselves are not in the header. The [T01 page](../w/wilcom-t01-embroidery.md#technical-specification) has a table of all the bits; the records are the same.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- <https://github.com/EmbroidePy/pyembroidery>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Dst`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Dst)
- [dexvert: `src/format/image/tajimaStich.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/tajimaStich.js)
- <https://community.kde.org/Projects/Liberty/File_Formats/Tajima_Ternary>
- <https://raw.githubusercontent.com/EmbroidePy/pyembroidery/main/pyembroidery/DstReader.py>
- [Wilcom Embroidery Web API guide](https://wilcom.com/web-api/developers/guide)
