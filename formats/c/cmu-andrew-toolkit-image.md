---
id: cmu-andrew-toolkit-image
name: "CMU Andrew Toolkit image"
also_known_as: []
kinds: ["raster"]
extensions: ["cmu", "atk"]
mime_types: []
platforms: []
developers: ["Andrew Project"]
first_released: "~1986"
date_basis: "estimate, with a sourced limit of >=1982"
registry_ids:
  just_solve: "CMU Andrew Toolkit image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["andrewRasterObject"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# CMU Andrew Toolkit image

CMU Andrew Toolkit image (or Andrew Toolkit raster object) refers to the use of the Andrew Toolkit Data Stream format to store raster images. 

The Data Stream format is a multimedia format developed at Carnegie Mellon University in conjunction with the [Andrew system](https://fileformats.archiveteam.org/wiki/Andrew_File_System). It is an [ASCII](https://fileformats.archiveteam.org/wiki/ASCII) text file containing a series of elements which can specify text, raster images, and other objects. Its raster image features are notable in that they are supported by some third-party software.

## How to recognise it

Files usually start with ASCII text "`\begindata{`".

Names other tools give it: `Andrew Raster object :atk:`, `Andrew Toolkit raster image data`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm atktopbm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): pbmtoatk, atktopbm
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [Data stream formats](http://netghost.narod.ru/gff/vendspec/cmu/cmu.txt)

### More links

- [CMU Formats File Format Summary](https://www.fileformat.info/format/cmu/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [Sample image](http://netghost.narod.ru/gff/sample/images/cmu/sample.cmu)
- [dexvert samples: andrewRasterObject](https://sembiance.com/fileFormatSamples/image/andrewRasterObject/)

## Original software

None recorded yet.

## Related formats

- [CMU Window Manager bitmap](../c/cmu-window-manager-bitmap.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Andrew_Project>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CMU_Andrew_Toolkit_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 43
