---
id: autofx-photographic-edges-afx
name: "AutoFX PhotoGraphic Edges AFX"
also_known_as: ["AFX"]
kinds: ["raster"]
extensions: ["afx"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["Auto F/X"]
first_released: "~1996"
date_basis: "estimate, with a sourced limit of <=1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["autoFX"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions"]
---

# AutoFX PhotoGraphic Edges AFX

A picture for Photo/Graphic Edges by Auto F/X, a program that gives photos decorated edges.

## How to recognise it

The file starts `88 40 47 59 0C 0B 1B 0B` in the 50 files TrID used, and `89 41 46 58 0D 0A 1A 0A` in the 12 that PNGCrushCS used. The extension is `.afx`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: real sample files; twelve samples; pulls out the picture JPEG by the offset in the header; the edge settings are not read; own claims: written files checked with XnView, ffmpeg |
| XnView | named in its format list, depth unknown |
| Konvertor (Windows, closed) | reads it, by [its own list](https://www.logipole.com/formats-g-en.htm) |
| Photo/Graphic Edges (Windows, Mac, closed) | the original program |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: AutoFx](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AutoFx/AutoFxFile.cs), notes on the layout

## Samples

- [dexvert samples: autoFX](https://sembiance.com/fileFormatSamples/image/autoFX/)
- [Photo/Graphic Edges 4, four discs](https://archive.org/details/photo-graphic-edges-never-do-square-again), all together 11,280 files. The files on the first disc date from May 1998 on, the others from November and December 1999:

| Disc | `.afx` files | Folders |
|---|---|---|
| 1 | 2,457 | `Light Tiles`, `Matte Textures`, `Volume IV` and others |
| 2 | 2,829 | `Volume V` to `Volume VII` |
| 3 | 2,375 | `Volume VIII`, `Volume IX` and others |
| 4 | 3,619 | `Volume XI` to `Volume XVII` |

## Original software

- [Photo/Graphic Edges 4.01](https://archive.org/details/photo-graphic-edges-never-do-square-again) (1999) → disc 1, `PGE401.EXE`. The notes on the disc say that it works alone or as a plug-in for Photoshop, on Windows and the Mac
- [Demo of Photo/Graphic Edges 6](https://archive.org/details/CMCD0404) (2003) → `Software/Demo/AutoFX/PGE6_Demo_Setup.exe`
- [Photo/Graphic Edges, volume 1](https://archive.org/details/auto-fx-graphic-photo-edges-vol-1) (1995): only pictures, and these are TIFF files, not `.afx`

None of them was opened for this page.

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, which worked it out from 12 files; there is no other source. Numbers are big-endian. The place of the picture is at offset 284 and its length at 288, 4 bytes each. The picture is an ordinary JPEG file that runs to the end of the file. Up to three more JPEG pictures can come before it: two that belong to the program and are the same in every file, and a small preview. Where the settings for the edges are stored is not known.

## Open questions and notes

- PNGCrushCS says that the first eight bytes are those of PNG with the letters `AFX` in it, that is `89 41 46 58 0D 0A 1A 0A`. TrID's bytes are the same with the lowest bit of each one flipped, so there may be two kinds.

## Sources

- Date: [PNGCrushCS: AutoFx](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AutoFx/AutoFxFile.cs) (says one sample carries a notice "© 1996 Auto F/X Corporation")
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AutoFx`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AutoFx)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 52
- [PNGCrushCS: AutoFx](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AutoFx/AutoFxFile.cs)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Auto FX PhotoGraphic Edges image`
- [Konvertor's list](https://www.logipole.com/formats-g-en.htm)
- [Photo/Graphic Edges 4](https://archive.org/details/photo-graphic-edges-never-do-square-again): lists of the files, `README.TXT`
