---
id: winmips
name: "WinMiPS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["pic"]
mime_types: []
platforms: []
developers: []
first_released: "?1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "WinMiPS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["winMiPS"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# WinMiPS

WinMiPS .PIC is a raster image format associated with the WinMiPS astronomical image processing software, and its successor, Iris.

WinMiPS is variously capitalized as WinMiPS, WinMIPS, or Winmips. It is not related to the WinMIPS64 instruction set simulator.

## How to recognise it

Names other tools give it: `WinMIPS :winm:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Siril (C, open source) | decodes the picture: readpic loads IRIS / WinMiPS .pic files at 16 bits per sample |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

### More links

- [IRIS](http://www.astrosurf.com/buil/us/iris/iris.htm)
- [Iris and WinMiPS overview](http://www.umanitoba.ca/science/astronomy/cbrown/imaging/wmipsovw.htm)

## Samples

- [IRIS](http://www.astrosurf.com/buil/us/iris/iris.htm) → [iris.zip](http://www.astrosurf.com/buil/us/iris/zip/iris.zip) → m51.pic
- [dexvert samples: winMiPS](https://sembiance.com/fileFormatSamples/image/winMiPS/)
- m51.pic also ships in the free IRIS download

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinMiPS), CC0
- <https://gitlab.com/free-astro/siril/-/raw/master/src/io/image_formats_internal.c>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 473
