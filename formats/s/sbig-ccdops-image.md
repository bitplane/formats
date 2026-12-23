---
id: sbig-ccdops-image
name: "SBIG CCDOPS image"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["sbig"]
mime_types: []
platforms: []
developers: []
first_released: "~1989"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "SBIG CCDOPS image"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sbigCCDOPS"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# SBIG CCDOPS image

SBIG CCDOPS image is a raster image file format produced by the CCDOPS software associated with SBIG CCD astronomical cameras. SBIG stands for Santa Barbara Instrument Group.

Images are 16-bit grayscale, and use a custom compression scheme based on [delta encoding](https://fileformats.archiveteam.org/wiki/delta_encoding).

[Ed. note: This article needs expansion, to explain different versions, and file extensions like .st4, .st7, .stx...]

## How to recognise it

Names other tools give it: `SBIG CCD ST-7/Standard Image :stx:`, `SBIG CCDOPS bitmap (generic)`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| netpbm sbigtopgm | decodes the picture |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): sbigtopgm
- [SBIG Software](http://www.sbig.com/support/software/)
- [SBIG Software Archive](http://www.sbig.com/support/software-archive/)

## Documentation

- [SBIG Type 3 Image File Format Application Note](http://www.sbig.com/site/assets/files/18151/file_format.pdf)

### More links

- [SBIG web site](http://www.sbig.com/)

## Samples

- [dexvert samples: sbigCCDOPS](https://sembiance.com/fileFormatSamples/image/sbigCCDOPS/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/SBIG_CCDOPS_image), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 395
