---
id: ip-display-ipf
name: "IP Display IPF"
also_known_as: []
kinds: ["raster", "scientific or geospatial"]
extensions: ["ipf"]
mime_types: []
platforms: []
developers: []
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
needs: ["developer", "samples"]
---

# IP Display IPF

IPF is a picture from an imaging plate, a film for X-rays that is read out by a laser. The IPAnalyzer manual has IP Display in its list of formats. It doesn't say whether that is a program or a device. The file is only the pixels, always of the same size.

## How to recognise it

There is no mark. The file has 64,000,000 bytes if it holds nothing else.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [IPAnalyzer and ReciPro](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs) (C#) | read |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Source of the reader](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs), function `Ipf`
- [IPAnalyzer manual, overview](https://github.com/seto77/IPAnalyzer/blob/314cdd6aed8206e8908cd6a95c567fa1c4b74244/docs/src/en/0-overview.md), which names IP Display

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Rigaku R-AXIS](../r/rigaku-r-axis.md), also from imaging plates, with a similar way of storing bright pixels
- [Fuji BAS image plate scan (IMG and INF)](../f/fuji-bas-img-inf.md), also from imaging plates

## Technical specification

The picture is 8000 pixels wide and 4000 high. The pixels follow row by row from the first byte. Each has 16 bits, high byte first.

If the top bit is 0, the number is the brightness. If it is 1, all 16 bits are turned over and the result is multiplied by 256.

## Open questions and notes

- This is one reader's view. It has the size fixed in its code, so it isn't known whether other sizes exist.
- A small brightness gives a small number below 8000h, but the numbers with the top bit set run the other way: FFFFh gives 0 and 8000h the highest value. No file has been opened to check this.
- Still to find: what IP Display is and who made it

## Sources

- Date: no source
- [Source of the reader](https://github.com/seto77/Crystallography/blob/667352b5833f3d0462f9ea5bd74b92f26084ffb9/Images/ImageIO.cs)
- [IPAnalyzer manual, overview](https://github.com/seto77/IPAnalyzer/blob/314cdd6aed8206e8908cd6a95c567fa1c4b74244/docs/src/en/0-overview.md)
