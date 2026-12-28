---
id: srisun-ssi
name: "SriSun SSI"
also_known_as: []
kinds: ["raster"]
extensions: ["ssi"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software"]
---

# SriSun SSI

A picture format known only from XnView, which lists it as "SriSun". Who made it was not found.

## How to recognise it

PNGCrushCS expects `srisunim` at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; its layout comes from XnView's converter, which opened the files it wrote |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [NConvert's page](https://www.xnview.com/en/nconvert/) only gives the name.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026.

## Related formats

None known.

## Technical specification

This layout comes only from PNGCrushCS, which worked it out from XnView's converter. The header has 256 bytes. The number of bits for each pixel is at 10: 1, 4, 8, 16 or 24. The width is at 12 and the height at 14, high byte first. The pixels follow with no packing. There is no palette, so up to 8 bits the picture is grey.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/SriSun`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/SriSun)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 423
