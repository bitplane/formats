---
id: sbig-ccdops-image
name: "SBIG CCDOPS image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sbig"]
mime_types: []
platforms: []
developers: ["Santa Barbara Instrument Group"]
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: about 1989"
registry_ids:
  just_solve: "SBIG CCDOPS image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sbigCCDOPS"]
opened_by: "library"
status: researched
needs: ["date"]
---

# SBIG CCDOPS image

SBIG CCDOPS image is a raster image file format produced by the CCDOPS software associated with SBIG CCD astronomical cameras. SBIG stands for Santa Barbara Instrument Group.

Images are 16-bit grayscale, and use a custom compression scheme based on [delta encoding](https://fileformats.archiveteam.org/wiki/delta_encoding).

[Ed. note: This article needs expansion, to explain different versions, and file extensions like .st4, .st7, .stx...]

## How to recognise it

Begins with a line of text such as `ST-7 Compressed Image` or `ST-7 Image`. The first word names the camera, or is `SBIG`.

## Versions and variants

The maker's note of December 2004 describes Type 3 files and says that the format changed before that. An older kind is described on the [ST-4 / ST-6](../s/sbig-st-4-st-6-camera-image.md) page.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| netpbm sbigtopgm | reads Type 3 files |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [SBIG Software](https://web.archive.org/web/20130302120826/http://www.sbig.com/support/software/) (archived copy)
- [SBIG Software Archive](http://www.sbig.com/support/software-archive/)

## Documentation

- [SBIG Type 3 Image File Format](https://web.archive.org/web/20151028025524/http://www.sbig.com/site/assets/files/18151/file_format.pdf), the maker's note, 1 December 2004 (archived copy)
- [SBIG web site](http://www.sbig.com/)

## Samples

- [dexvert samples: sbigCCDOPS](https://sembiance.com/fileFormatSamples/image/sbigCCDOPS/)

## Original software

None recorded yet.

## Related formats

- [SBIG ST-4 / ST-6](../s/sbig-st-4-st-6-camera-image.md): earlier kinds

## Technical specification

A 2048-byte header of text lines gives the size, exposure, telescope and so on, and ends with `End`. The pixels are 16-bit grey and follow in rows from the top left. They can be plain or compressed; the maker's note describes both.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SBIG_CCDOPS_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 395
- <https://web.archive.org/web/20151028025524/http://www.sbig.com/site/assets/files/18151/file_format.pdf>
- <https://netpbm.sourceforge.net/doc/sbigtopgm.html>
