---
id: mvg
name: "MVG"
also_known_as: ["Magick Vector Graphics"]
kinds: ["vector"]
extensions: ["mvg"]
mime_types: []
platforms: []
developers: ["ImageMagick Studio"]
first_released: "~1999"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: "MVG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions"]
---

# MVG

ImageMagick's own drawing language. It is plain text, and can be a file or a part of a command.

## How to recognise it

There is no signature. The files are text and usually begin with `push graphic-context`. The extension is `.mvg`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | the owner's own program; draws the file. It can also write one, mostly from a drawing made with ImageMagick |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Magick Vector Graphics](https://imagemagick.org/magick-vector-graphics/), the full description by ImageMagick

## Samples

- [piechart.mvg](https://github.com/ImageMagick/ImageMagick/blob/master/www/source/piechart.mvg) (dead link, no archived copy found), by ImageMagick
- [dexvert samples: magickVectorGraphic](https://sembiance.com/fileFormatSamples/image/magickVectorGraphic/)

## Original software

None recorded yet.

## Related formats

- [MIFF](../m/miff.md): ImageMagick's format for pictures made of pixels

## Technical specification

Each line is one command, such as `fill 'red'`, `stroke-width 4`, `rectangle 1330,100 1370,140`, `text` or `path`. Paths use the same letters as SVG. `push graphic-context` and `pop graphic-context` keep and bring back the settings.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/ImageMagick>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MVG), CC0
- <https://imagemagick.org/magick-vector-graphics/>
