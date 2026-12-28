---
id: vis-bitmap
name: "VIS bitmap (VIS)"
also_known_as: []
kinds: ["raster"]
extensions: ["vis"]
mime_types: []
platforms: ["Unix"]
developers: ["MIT Artificial Intelligence Laboratory"]
first_released: "<=1991"
date_basis: "sourced limit: a mail of 13 November 1991 with a reader for the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# VIS bitmap (VIS)

A simple picture format from the Artificial Intelligence Laboratory of MIT. Several laboratories that worked on computer vision used it to store and show pictures. Lines of text come first, then the plain pixels.

TrID, a program that names files by their bytes, has a "VIS bitmap" that starts in the same way. The Windows converter Konvertor also has a "VIS" with the ending `.vis`. That it means this format is likely, but not proven.

## How to recognise it

By [TrID](https://mark0.net/soft-trid-e.html) the file starts with the letters `VISF=` (`56 49 53 46 3D`). Its rule rests on 4 files.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| xv (Unix), with the patch by Thomas Breuel | reads and writes the format; the patch comes with the source of xv, in the folder for unsupported additions |
| Konvertor (Windows, closed) | reads the file with a plug-in, by its own list |

None of the programs was run for this page.

## Documentation

- [The patch for xv](https://github.com/haegar/xv/blob/764adca61245b1428fe8f166c6f8e39204c3c6dd/unsupt/vis): a mail that describes the format in a few sentences, with the source of a reader and a writer
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm), which names the format

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The file starts with lines of the form `name=value`. A line whose first character is a form feed (0x0C) ends them, and the pixels follow.

| Line | Meaning |
|---|---|
| `VISF=` | the mark at the start |
| `DIMS=` | width and height, as two numbers in text |
| `ETYPE=` | kind of the pixels: `uchar` is one byte each; `float` is a number with a fraction in single precision, in the byte order of the machine |

A later line with the same name replaces an earlier one, so the header can keep its own history.

The pixels are stored by columns: the left column first, each from the bottom to the top. If the environment variable `VIS_RASTER` is set, the patch takes ordinary rows instead; nothing in the file tells the two apart. For `float` the patch spreads the values between the smallest and the largest over 0 to 255.

## Open questions and notes

- Searched for this name: archive.org (full text) and GitHub. A search of the web on 28 December 2026 led to the patch for xv. No sample was found, and no program of the laboratory itself
- By TrID the ending `.vis` is also used by Visionaire Studio for finished adventure games and by LABTECH Realtime VISION for its displays. Those formats start with other bytes.

## Sources

- Date and maker: [mail by Thomas M. Breuel, 13 November 1991](https://github.com/haegar/xv/blob/764adca61245b1428fe8f166c6f8e39204c3c6dd/unsupt/vis)
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [TrID](https://mark0.net/soft-trid-e.html), its definition "VIS bitmap"
