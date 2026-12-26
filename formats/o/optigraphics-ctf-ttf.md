---
id: optigraphics-ctf-ttf
name: "Optigraphics CTF / TTF"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["ctf", "ttf"]
mime_types: []
platforms: []
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "documentation", "specification", "samples"]
---

# Optigraphics CTF / TTF

Scanned pages or drawings. The name comes from XnView's format list, which has two kinds: Optigraphics (`.ctf`) and Optigraphics Tiled (`.ttf`). Nothing was found about the maker.

## How to recognise it

It is probably a [TIFF](../t/tiff.md) file with another extension, see below. TrueType fonts also use `.ttf`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | in its format list |
| PNGCrushCS | reads `.ctf` as an ordinary TIFF file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): probably the same thing

## Technical specification

PNGCrushCS's source says that XnView uses its TIFF reader for both kinds. If that is right, other TIFF readers can open the files too. No other source was found.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Tiff/TiffFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Tiff/TiffFile.cs)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 308
