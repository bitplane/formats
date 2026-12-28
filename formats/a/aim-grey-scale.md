---
id: aim-grey-scale
name: "AIM grey scale"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["ima", "im"]
mime_types: []
platforms: []
developers: []
first_released: "<=1999"
date_basis: "sourced limit: XnView's format list of October 1999 names it; our estimate without a source: about 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# AIM grey scale

Plain grey pictures that XnView lists as AIM Grey Scale, with the extensions `.ima` and `.im`. What AIM stands for, and who made it, was not found.

## How to recognise it

The file has no signature. A second file with the same name and the extension `.hd` gives the size.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; headerless 8-bit samples; the size is in a companion .hd file ("built from the loader that reads it"); own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org were searched for the name on 28 December 2026.

## Related formats

- Atari Image Manager pictures also use `.im`, but have a header, says PNGCrushCS

## Technical specification

The only source is PNGCrushCS, which worked it out from XnView's behaviour: one byte per pixel, 0 is black, starting at the top left, with no header. If the `.hd` file is missing, a file of 65,536 bytes is taken as 256 × 256.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/19991001211954/http://perso.wanadoo.fr:80/pierre.g/html/formats.html), archived 1 October 1999
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AimGreyScale`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AimGreyScale)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 20
