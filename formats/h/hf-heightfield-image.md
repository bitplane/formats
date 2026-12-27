---
id: hf-heightfield-image
name: "HF heightfield image"
also_known_as: []
kinds: ["raster"]
extensions: ["hf"]
mime_types: []
platforms: []
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "samples", "original software", "reverse engineering"]
---

# HF heightfield image

A format for tables of heights that XnView lists as "HF". Which program it comes from was not found.

## How to recognise it

Extension `.hf`. No signature was found.

## Versions and variants

None were found.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not known.

## Related formats

- [HF2 / HFZ heightfield](../h/hf2-hfz-heightfield.md): a later format with a similar name; no link between them was found
- [Leveller heightfield](../l/leveller-heightfield.md): whether this is the same file was not found out

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.
- HF-Lab by John P. Beale, a DOS program for height fields, has a name that fits. An [article about it](https://archive.org/details/Pcmania58) (PCmanía 58, in Spanish) only shows how it saves TGA files, so there is no proof.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 181
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/HfImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/HfImage)
- [PCmanía 58](https://archive.org/details/Pcmania58): article about HF-Lab
