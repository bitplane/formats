---
id: spaceward-graphics
name: "Spaceward Graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["r", "cvs", "rir"]
mime_types: []
platforms: ["Windows"]
developers: ["Spaceward"]
first_released: "~1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Spaceward Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["satoriPaint"]
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "original software", "reverse engineering"]
---

# Spaceward Graphics

Spaceward Graphics refers to the graphics file formats associated with a company named Spaceward, and its Satori family of graphics software for Windows, including Satori Paint.

## How to recognise it

| File | Start of the file |
|---|---|
| `.cvs` | `30 00 00 00` and the text `GLCWIND picture file (c) Spa...` |
| `.rir` | `A1 00 00 00`, with `RIR scaled rasters (c) Spaceward` at 16 |
| `.r` | not found |

From TrID.

## Versions and variants

| Extension | What it holds |
|---|---|
| `.r` | a picture |
| `.cvs` | a Satori canvas; the wiki takes it for a drawing |
| `.rir` | a picture stored at several sizes, going by its signature |

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy) (.R format)

## Documentation

None found.

## Samples

- [dexvert samples: satoriPaint](https://sembiance.com/fileFormatSamples/image/satoriPaint/)

## Original software

- Satori; Windows
- Best starting point available: only sample files
- Remark: no copy found; the archive.org item recorded before is a tile game

## Related formats

None known.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Formats

- Spaceward file (.R) (a raster image format)
- Satori Canvas file (.CVS) (presumably a vector image format)
- Satori Raster file (.RIR)

For ".R" format, [Image Alchemy](https://fileformats.archiveteam.org/wiki/Image_Alchemy)'s documentation implies that the image channels are stored in separate .R, .G, .B, and .A files. It's not clear if this is just a clerical error, or a reference to a different version of the format, or what. The Image Alchemy software actually only produces a .R file, containing all channels. And the available Satori Paint documentation only mentions the .R file.

## Open questions and notes

- Other work: PNGCrushCS open issue #1077 (Spaceward Graphics / Satori (.r, .rir))
- The Satori website that the wiki lists now leads to an unrelated search engine.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Spaceward_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Spaceward_Graphics), CC0
- [dexvert: `src/format/image/satoriPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/satoriPaint.js)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
