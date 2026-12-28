---
id: maw-ware-textures
name: "Maw-Ware textures"
also_known_as: []
kinds: ["texture"]
extensions: ["mtx"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of November 2002 names it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "documentation"]
---

# Maw-Ware textures

A simple picture for 3D graphics, known only from XnView's format list. Nothing was found about Maw-Ware or its programs.

## How to recognise it

Begins with `69 00 00 00`, which is not enough to be sure. The extension is `.mtx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/tree/95988469ad164b7bfe605b84417f8775986d2513/Hawkynt.FileFormats.Images/Formats/MawWareTexture) (C#) | has a reader and a writer |
| XnView | reads it, according to PNGCrushCS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

The only source is PNGCrushCS. Its author had no real file, and worked the layout out by giving XnView made-up files to see which ones it accepted. Little-endian:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `69 00 00 00` |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | bytes per pixel: 1 (grey), 3 (red, green, blue) or 4 (one more, meaning unknown) |
| 16 | 4 | not known |
| 20 | | pixels, from the top, not packed |

XnView also accepts 2 bytes per pixel, but how those are to be read is not known.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20021107161257/http://perso.wanadoo.fr:80/pierre.g/xnview/de_formats.html), archived 7 November 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/MawWareTexture`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MawWareTexture)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 269
