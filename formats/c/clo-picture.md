---
id: clo-picture
name: "Cloé picture"
also_known_as: []
kinds: ["raster"]
extensions: ["clo", "cloe"]
mime_types: []
platforms: []
developers: ["Pierre-e Gougelet"]
first_released: ">=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Cloé picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "samples"]
---

# Cloé picture

Pictures from Cloé, a program by Pierre-e Gougelet that makes 3D pictures by following rays of light.

## How to recognise it

The files start with `CLOEII` or `CLOEMM`. Then come `8B 8B`, `8C 8C` or `8D 8D` for the kind of pixels.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 8B 8B | not found | 8 bits | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CLO) |
| 8C 8C | not found | 16 bits | as above |
| 8D 8D | not found | Numbers with a decimal point | as above |

## What opens it

| Program | What it does |
|---|---|
| XnView, NConvert | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [docrtf.zip](http://cloe.xnview.com/html/download/docrtf.zip) → CLOE.RTF, p. 76–77 (in French)

- Notes: CLOE.RTF, pages 76-77, in French, by the author of XnView

## Samples

None recorded yet.

## Original software

- [Cloé](http://cloe.xnview.com/), the site of its maker, in French

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The wiki says a description is in `docrtf.zip` from the author's site. It was not opened.
- PNGCrushCS has a reader named after this format, but it expects no signature and so contradicts the wiki. It was not used here.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Clo%C3%A9_picture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Clo%C3%A9_picture), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Cloe`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Cloe)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 92
- <http://cloe.xnview.com/html/download/docrtf.zip>
