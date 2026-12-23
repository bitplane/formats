---
id: packjpg
name: "PackJPG"
also_known_as: []
kinds: ["raster"]
extensions: ["pjg"]
mime_types: []
platforms: []
developers: ["Matthias Stirner, HTW Aalen University"]
first_released: "2007"
date_basis: "sourced"
registry_ids:
  just_solve: "PackJPG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PackJPG

packJPG repacks a [JPEG](../j/jpeg.md) file about 20% smaller, with no loss, into a `.pjg` file that can be turned back into the original JPEG. It is a compression tool more than a picture format. It has been open source since version 2.5.

## How to recognise it

Files begin with the two bytes `JS`. In default files the next byte is the version: 25 means v2.5.

## Versions and variants

Files made by one main version can't be opened by another. Letters after the number (2.5a, 2.5b) don't change the format.

| Version | Date | What changed | Source |
|---|---|---|---|
| 1.9a | 2007-04-20 | first release, not public | [Readme](https://raw.githubusercontent.com/packjpg/packJPG/master/Readme.txt) |
| 2.0 | 2007-05-28 | first public version | same |
| 2.2 | 2007-08-05 | compresses about 2% better | same |
| 2.3 | 2007-09-18 | accepts progressive and extended JPEG, and CMYK | same |
| 2.4 | 2010-03-24 | compresses 1 to 2% better; arithmetic coder rewritten | same |
| 2.5 | 2011-11-11 | about 0.5% better; source released | same |
| 2.5n | 2026-11-22 | latest seen; same format as 2.5 | same |

## What opens it

| Program | What it does |
|---|---|
| packJPG | reads and writes, but only files of its own main version; gives back a JPEG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

- [packJPG source and documentation](https://github.com/packjpg/packJPG)
- [packJPEG website](https://web.archive.org/web/20160328181618/http://packjpg.encode.ru/) (archived copy)
- [Old packJPG website](https://web.archive.org/web/20130110210536/http://www.elektronik.htw-aalen.de/packjpg) (archived copy)

## Samples

None recorded yet.

## Original software

- packJPG writes the format. Source and releases: <https://github.com/packjpg/packJPG>

## Related formats

- [JPEG](../j/jpeg.md): what goes in and comes out
- [packPNM](../p/packpnm.md): sister tool for PNM, BMP and Radiance HDR

## Technical specification

After `JS` comes either a zero byte and a block of custom settings, or straight away the version number (20, meaning 2.0, or higher). The rest is one arithmetic-coded stream holding the JPEG headers and the coefficients.

## Open questions and notes

None recorded yet.

## Sources

- Date: [packJPG Readme](https://raw.githubusercontent.com/packjpg/packJPG/master/Readme.txt), history section
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PackJPG), CC0
- <https://github.com/packjpg/packJPG>
- [packJPG: `source/pjg_codec.cpp`](https://github.com/packjpg/packJPG/blob/master/source/pjg_codec.cpp)
- [packJPG version numbering](https://raw.githubusercontent.com/packjpg/packJPG/master/docs/versionnumbering.txt)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (packJPG compressed JPEG bitmap)
