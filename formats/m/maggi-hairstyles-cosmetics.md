---
id: maggi-hairstyles-cosmetics
name: "Maggi Hairstyles & Cosmetics"
also_known_as: []
kinds: ["raster"]
extensions: ["fff"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification", "samples", "documentation"]
---

# Maggi Hairstyles & Cosmetics

Client records from a program called MAGGI Hairstyles & Cosmetics, each with a portrait photo stored as a JPEG. Nothing was found about the program itself.

## How to recognise it

The text `hairstyles & cosmetic` stands at offset 452 (`0x1C4`), according to PNGCrushCS. The extension is `.fff`, which Hasselblad and Imacon cameras also use for [a different format](https://fileformats.archiveteam.org/wiki/Imacon_3F).

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fff) (C#) | takes the JPEG out |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [JPEG](../j/jpeg.md): the portrait inside

## Technical specification

The only source is PNGCrushCS, which does not say where its facts come from. A text at offset 452 names the program, and an ordinary JPEG begins at offset 3272 (`0xCC8`). The meaning of the rest is not known.

## Open questions and notes

- Looked in the ArchiveTeam wiki and TrID's list; neither has this format.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Fff`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fff)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 264
