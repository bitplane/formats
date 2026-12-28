---
id: portrait-cvp
name: "Portrait CVP (XnView)"
also_known_as: []
kinds: ["raster"]
extensions: ["cvp"]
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
needs: ["date", "versions", "samples"]
---

# Portrait CVP (XnView)

A picture format known only from XnView's list, where it is called "Portrait". Which program made it was not found.

## How to recognise it

No signature. The file must be 786,432 bytes long.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; headerless, three 512 x 512 planes; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: `PortraitFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Portrait/PortraitFile.cs): the only layout found, worked out from XnView's converter

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

The only layout found is from PNGCrushCS, which worked it out from XnView's converter. The picture is always 512x512 in full colour, with no header. All the red values come first, then green, then blue, one byte each.

## Open questions and notes

- TrID has no definition for it.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Portrait`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Portrait)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 362
