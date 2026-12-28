---
id: winmips
name: "WinMiPS"
also_known_as: ["IRIS PIC"]
kinds: ["scientific or geospatial"]
extensions: ["pic"]
mime_types: []
platforms: ["Windows"]
developers: ["Christian Buil"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: perhaps 1993"
registry_ids:
  just_solve: "WinMiPS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["winMiPS"]
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# WinMiPS

Pictures from WinMiPS and Iris, two programs by Christian Buil for astronomers who take pictures through a telescope. WinMiPS ran on Windows 3.1; Iris replaced it.

## How to recognise it

Files start with `FC 31 22 01`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Siril | open source; reads grey and three-colour pictures with 16 bits per value |
| Iris (Windows, free) | the later program by the same author |
| XnView | in its list of formats; how much it reads was not found |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [IRIS](http://www.astrosurf.com/buil/us/iris/iris.htm)
- [Iris and WinMiPS overview](https://web.archive.org/web/20041103133208/http://www.umanitoba.ca/science/astronomy/cbrown/imaging/wmipsovw.htm)

## Samples

- [IRIS](http://www.astrosurf.com/buil/us/iris/iris.htm) → [iris.zip](http://www.astrosurf.com/buil/us/iris/zip/iris.zip) → m51.pic
- [dexvert samples: winMiPS](https://sembiance.com/fileFormatSamples/image/winMiPS/)

## Original software

- [Iris 5.59](https://buil.astrosurf.com/iris-software.html) (24 June 2010)

## Related formats

- [FITS](../f/flexible-image-transport-system.md): the common format in astronomy, which Iris reads too

## Technical specification

From the source of Siril. Numbers have the low byte first.

| Place | Length | What it holds |
|---|---|---|
| 0 | 4 | `FC 31 22 01` |
| 68 | 2 | Width |
| 70 | 2 | Height |
| 80 | 12 | Settings of the camera; Siril calls them "bin" |
| 92 | 2 | Number of colour planes |
| 94 | 10 | Date |
| 104 | 12 | Time |
| 118 | 4 | Highest and lowest value to show |

The header is 290 bytes long. The pixels have 16 bits each, one colour plane after the other.

## Open questions and notes

- An overview page from 2004 says that values in WinMiPS and Iris go up to 32,767 only.
- The first date was not found.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/WinMiPS), CC0
- <https://gitlab.com/free-astro/siril/-/raw/master/src/io/image_formats_internal.c>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 473
- [Iris and WinMiPS overview (archived)](https://web.archive.org/web/20041103133208/http://www.umanitoba.ca/science/astronomy/cbrown/imaging/wmipsovw.htm)
