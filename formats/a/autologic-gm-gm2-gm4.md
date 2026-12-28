---
id: autologic-gm-gm2-gm4
name: "Autologic GM / GM2 / GM4"
also_known_as: ["GM"]
kinds: ["raster"]
extensions: ["gm", "gm2", "gm4"]
mime_types: []
platforms: []
developers: ["Autologic"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1985"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# Autologic GM / GM2 / GM4

Pictures for the phototypesetters of Autologic, machines that set text and pictures on film for printing.

## How to recognise it

The file starts `FF 04 00 07`. The extensions are `.gm`, `.gm2` and `.gm4`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Image Alchemy (closed) | reads and writes graphics modes 2 (black and white) and 4 (grey), going by its manual |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: the inline HSI form, layout taken from XnView's converter; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: Autologic](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Autologic/AutologicFile.cs), notes on the layout
- [Image Alchemy manual](https://archive.org/details/manualzilla-id-5894277), page 104: which kinds the program takes. It knows only the inline form for the High Speed Interface, and a Graphics Parameter Block must come before the picture

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The address autologic.com now belongs to another firm.

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, which worked it out from XnView's behaviour; there is no other source except TrID for the first four bytes. Numbers are big-endian, and lengths count 2-byte units. The first record is `FF04`, its length (7), the width, the height, nine bytes of unknown use, and the number of grey levels. The width is at offset 4, the height at 6 and the levels at 17. Other records hold the picture: `FF08`, the length, the data. If the levels are 255, there is one byte per pixel. Otherwise a byte below 128 is a pixel. A higher one stands for a count, its value less 127. Right after a pixel in the same record, the count is how many times that pixel stands in all. Elsewhere, it repeats the last pixel that many times more. 0 is white and the highest level is black.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Autologic`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Autologic)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 60
- [PNGCrushCS: Autologic](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Autologic/AutologicFile.cs)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Autologic bitmap`, from 12 files
- [Image Alchemy manual](https://archive.org/details/manualzilla-id-5894277), page 104
