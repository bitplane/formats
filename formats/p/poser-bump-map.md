---
id: poser-bump-map
name: "Poser Bump Map"
also_known_as: []
kinds: ["raster"]
extensions: ["bum"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "estimate, with a sourced limit of >=1995"
registry_ids:
  just_solve: "Poser Bump Map"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Poser Bump Map

A Poser Bump Map (BUM) is a file used by a program called Poser for storing bump maps, which are a variety of bitmaps that represent the texture of a rough 3-D surface. BUM files are actually in the same format as Windows [BMP](../b/bmp.md) files, and can be opened in most graphic programs if the extension is renamed to .bmp.

## How to recognise it

Begins `BM`, like any BMP file.

## Versions and variants

No versions are recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: real sample files; three samples, all plain 32-bit bitmaps; own claims: written files checked with ImageMagick, XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |
| Pillow, ImageMagick and other BMP readers | read it as BMP once it is renamed, says the wiki |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

### More links

- [Mastering Bump Maps for Poser and Bryce](https://web.archive.org/web/20140306122453/http://docs.daz3d.com/doku.php/artzone/pub/tutorials/textures/textures-poser03) (archived copy)
- [Bump Maps and File Formats](https://web.archive.org/web/20130601112524/http://docs.daz3d.com/doku.php/artzone/pub/tutorials/poser/poser-maps02) (archived copy)
- [Converting BUM files to jpg (forum discussion)](http://forum.runtimedna.com/showthread.php?10354-Converting-BUM-files-to-jpg)

## Samples

- [BUM Sample File](https://archive.org/download/p2win/P2_WIN.iso/TEXMAPS%2FGCARTER%2FFEMALE%2FFEYEBALL.BUM)

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the same format
- [Poser files](../p/poser-files.md): figures, poses and scenes of the same program

## Technical specification

A Windows BMP file. PNGCrushCS found that three samples were plain 32-bit bitmaps.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: Poser](https://en.wikipedia.org/wiki/Poser_%28software%29)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Poser_Bump_Map), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Bmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 363
