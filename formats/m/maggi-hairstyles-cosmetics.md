---
id: maggi-hairstyles-cosmetics
name: "Maggi Hairstyles & Cosmetics"
also_known_as: []
kinds: ["raster"]
extensions: ["fff"]
mime_types: []
platforms: []
developers: ["SOLution LABoratory"]
first_released: "<=2000"
date_basis: "sourced limit: version 5.3 of the program"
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

Client records from a program called MAGGI Hairstyles & Cosmetics, each with a portrait photo stored as a JPEG. The program puts make-up and hairstyles on a photo of a face. SOLution LABoratory sold it as shareware.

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

- [Maggi 5.3](https://archive.org/details/maggi53_zip) (2000), shareware

It was not opened for this page.

## Related formats

- [JPEG](../j/jpeg.md): the portrait inside

## Technical specification

The only source is PNGCrushCS, which does not say where its facts come from. A text at offset 452 names the program, and an ordinary JPEG begins at offset 3272 (`0xCC8`). The meaning of the rest is not known.

## Open questions and notes

- Looked in the ArchiveTeam wiki and TrID's list; neither has this format.

## Sources

- Date: [Maggi 5.3](https://archive.org/details/maggi53_zip), copyright 1999-2000
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Fff`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Fff)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 264
