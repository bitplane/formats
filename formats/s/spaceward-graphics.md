---
id: spaceward-graphics
name: "Spaceward Graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["r", "cvs", "rir"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1996"
date_basis: "sourced"
registry_ids:
  just_solve: "Spaceward Graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["satoriPaint"]
opened_by: "nothing found"
status: draft
needs: ["versions", "specification", "original software", "reverse engineering"]
---

# Spaceward Graphics

Spaceward Graphics refers to the graphics file formats associated with a company named Spaceward, and its Satori family of graphics software for Windows, including Satori Paint.

## How to recognise it

Names other tools give it: `Satori Paint Canvas`, `Satori RIR scaled raster`.

## Versions and variants

None recorded yet.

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

### More links

- [Satori Paint](https://en.wikipedia.org/wiki/Satori_Paint)
- [Satori website](http://www.satoripaint.com/) (Seems to be abandoned)
  - [Supported Raster Image Formats](http://www.satoripaint.com/ProdInfo/imageformats.htm)

## Samples

- [dexvert samples: satoriPaint](https://sembiance.com/fileFormatSamples/image/satoriPaint/)
- 229 on DiscMaster, "all appear to be ones distributed with the program itself"

## Original software

- Satori; Windows
- Best starting point available: only sample files
- Remark: no copy found; the archive.org item recorded before is a tile game

## Related formats

None recorded yet.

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

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Spaceward_Graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Spaceward_Graphics), CC0
- [dexvert: `src/format/image/satoriPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/satoriPaint.js)
