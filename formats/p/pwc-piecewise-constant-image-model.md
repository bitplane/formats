---
id: pwc-piecewise-constant-image-model
name: "PWC (Piecewise-Constant Image Model)"
also_known_as: []
kinds: ["raster"]
extensions: ["pwc"]
mime_types: []
platforms: []
developers: ["Paul Ausbeck, Caravian"]
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "PWC (Piecewise-Constant Image Model)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: []
---

# PWC (Piecewise-Constant Image Model)

PWC (Piecewise-Constant Image Model) is a compressed raster image file format. It works best with images that have a limited number of colors, such as paletted images.

## How to recognise it

Begins `4yVa` (TrID, from 15 files).

## Versions and variants

Only one version is known.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS | reads and writes; its author says the files match those of the original encoder exactly |
| XnView | needs a plugin and Windows; the ArchiveTeam wiki says it shows most files wrongly |

PNGCrushCS says its layout came from: vendor's own software (pwcencode 1.5.1).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- <http://www.caravian.com/research/index.htm> → [pwc.zip](http://www.caravian.com/research/packages/pwc.zip) (Windows binaries)

## Documentation

- [PNGCrushCS: PWC bitstream specification](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pwc/SPEC.md), worked out from the original programs
- [Caravian: PWC research page](http://www.caravian.com/research/index.htm), with a list of papers on the method

## Samples

- <http://www.caravian.com/research/index.htm> → [pwc.zip](http://www.caravian.com/research/packages/pwc.zip) → *.pwc

## Original software

- [pwc.zip](http://www.caravian.com/research/packages/pwc.zip): the encoder and decoder for Windows

## Related formats

- [GIF](../g/gif.md): the format it was meant to replace on web pages

## Technical specification

The layout comes only from PNGCrushCS, whose author worked it out from the original encoder (version 1.5.1), decoder and library. Low byte first. The header gives the height, width, bits per pixel (1, 4 or 8) and options, then a palette of blue, green and red. The picture is one stream of arithmetic coding. The coder guesses each pixel from its neighbours and can skip over areas of one colour.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PWC_(Piecewise-Constant_Image_Model)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PWC_(Piecewise-Constant_Image_Model)), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/Pwc>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 148
- <https://dblp1.uni-trier.de/rec/journals/pieee/Ausbeck00.html>
- <http://www.caravian.com/research/index.htm>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Piecewise-Constant Image Model bitmap)
