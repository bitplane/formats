---
id: lucasfilm-picture
name: "Lucasfilm picture"
also_known_as: []
kinds: ["raster"]
extensions: ["lff"]
mime_types: []
platforms: []
developers: []
first_released: "~1984"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Lucasfilm picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lucasfilmPicture"]
opened_by: "open tool"
status: draft
needs: ["date", "versions"]
---

# Lucasfilm picture

Lucasfilm picture (or Lucasfilm file format, or LFF) is a raster image file format.

It is closely related to [Pixar picture](../p/pixar-picture.md), maybe identical to it, or a predecessor of it.

## How to recognise it

Files begin with bytes `0x80 0xE8`. Not always?

Names other tools give it: `Prims :lff:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| LFF utilities (C source, 1980s-90s) | decodes the picture: the format's own library; read_lff.c and rle.c |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [LFF utilities](http://ftp.funet.fi/index/graphics/packages/lff/lff.tar.gz)
See also [Pixar picture](../p/pixar-picture.md).

## Documentation

- [LFF utilities](http://ftp.funet.fi/index/graphics/packages/lff/lff.tar.gz) → doc/lff.ps

- Notes: doc/lff.ps in the same package

## Samples

- [dexvert samples: lucasfilmPicture](https://sembiance.com/fileFormatSamples/image/lucasfilmPicture/)

## Original software

None recorded yet.

## Related formats

- Pixar picture, Prisms PRI

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS's LucasFilm entry uses a made-up "LFF" header and is not credited
- its Prisms reader claims .lff

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lucasfilm_picture), CC0
- <http://ftp.funet.fi/index/graphics/packages/lff/lff.tar.gz>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 250
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/LucasFilm`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/LucasFilm)
