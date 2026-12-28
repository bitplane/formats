---
id: cmu-andrew-toolkit-image
name: "CMU Andrew Toolkit image"
also_known_as: ["ATK raster"]
kinds: ["raster"]
extensions: ["cmu", "atk"]
mime_types: []
platforms: []
developers: ["Carnegie Mellon University"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of >=1982"
registry_ids:
  just_solve: "CMU Andrew Toolkit image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["andrewRasterObject"]
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# CMU Andrew Toolkit image

The picture part of documents from the Andrew Toolkit, made at Carnegie Mellon University. It is written as text.

## How to recognise it

The text starts with `\begindata{raster,` and a number.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm atktopbm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [Description from the makers](http://netghost.narod.ru/gff/vendspec/cmu/cmu.txt)
- [Data stream formats](http://netghost.narod.ru/gff/vendspec/cmu/cmu.txt)

### More links

- [CMU Formats File Format Summary](https://www.fileformat.info/format/cmu/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [CMU.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FCMU%2FCMU.TXT): "Data stream formats in the Andrew User Interface System", by W. J. Hansen, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [Sample image](http://netghost.narod.ru/gff/sample/images/cmu/sample.cmu)
- [dexvert samples: andrewRasterObject](https://sembiance.com/fileFormatSamples/image/andrewRasterObject/)

## Original software

None recorded yet.

## Related formats

- [CMU Window Manager bitmap](../c/cmu-window-manager-bitmap.md): another picture format from the same project

## Technical specification

From the makers' description. The second line has the version (2), settings for turning or inverting the picture, the scale, and the part of the picture to show. The third line has the word `bits`, a number, the width and the height. Each row of black and white pixels is then written as text, with codes for repeated bytes. The last line is `\enddata{raster,` with the same number. The description also names two other forms, `refer` and `file`, which were not in use.

## Open questions and notes

- The Andrew project began in 1982 and was put to use in 1985, by [Wikipedia](https://en.wikipedia.org/wiki/Andrew_Project). netpbm's reader is from 1991.

## Sources

- Date: <https://en.wikipedia.org/wiki/Andrew_Project>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMU_Andrew_Toolkit_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 43
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
