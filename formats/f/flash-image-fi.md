---
id: flash-image-fi
name: "Flash Image FI"
also_known_as: []
kinds: ["raster"]
extensions: ["fi"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1998"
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

# Flash Image FI

A picture format that XnView lists as "Flash Image". Pictures have 256 colours, or are JPEG files with a header in front.

## How to recognise it

Extension `.fi`. Files begin with `09 43 22 13` (PNGCrushCS). It is not related to the fractal `.fif` format.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads and writes; the layout was taken from XnView's converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026.

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, which worked it out from XnView's converter: a 20-byte big-endian header with signature, width, height, a mode and the number of colours. In modes 1 and 2 a JPEG file follows at offset 598. In the others, zlib-packed data holds the palette and then one byte per pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/FlashImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/FlashImage)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 156
