---
id: iss-image
name: "ISS image"
also_known_as: []
kinds: ["raster"]
extensions: ["iss"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1992"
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

# ISS image

A picture format that XnView lists as "ISS". It probably belongs to the Image Speeder of 3K ComputerBild, a machine for printing firms: the first bytes `3KCBIMSP` can be read as "3K ComputerBild IMage SPeeder". No source says so.

## How to recognise it

Extension `.iss`. Files begin with `3KCBIMSP` (PNGCrushCS).

## Versions and variants

PNGCrushCS knows two kinds: 1 is black and white, and 2 is 256 greys.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads and writes; layout taken from XnView's reader and checked against XnView |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for "Image Speeder" on 28 December 2026.

## Related formats

- [Image Speeder ISH](../i/image-speeder-ish.md): probably of the same maker

## Technical specification

From PNGCrushCS, which is the only source: big-endian. A 512-byte header with the kind, the height and the width. The plain lines follow, and 0 is white. Lines of the black-and-white kind are padded to a multiple of 32 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Iss`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Iss)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 200
