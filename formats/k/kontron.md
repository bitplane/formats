---
id: kontron
name: "KONTRON"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "KONTRON"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# KONTRON

KONTRON refers to a raster image format apparently associated the Kontron image analysis software, which is used with scanning electron microscopy. It may also be associated with other things, such as KONTRON PEP, and the IMCO/S system. Kontron is a German company associated with embedded systems.

The format is related to [Zeiss BIVAS](../z/zeiss-bivas.md) (DTA) format. The distinction between these two formats is not clear.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GrafX2 (C, open source) | decodes the picture: format named "img"; its table lists both a loader and a saver, and the same 6-byte signature is written by its emergency backup; the wiki says it reads KONTRON |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (may require .dta file extension)
- [GrafX2](http://pulkomandy.tk/projects/GrafX2) (format named "img")
- [PV](http://w-wiedmann.homepage.t-online.de/homepage.htm) (MS-DOS binary)

## Documentation

### More links

- [KONTRON company site](http://www.kontron.com/)
- [PV documentation](http://w-wiedmann.homepage.t-online.de/pveinfo.htm) has some information

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Supported-formats lists mentioning KONTRON

- [em2em](https://www.imagescience.de/manuals/em2em.pdf)
- [Reischke](http://www.reischke.de/dtr/formats.htm)

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KONTRON), CC0
- <https://gitlab.com/GrafX2/grafX2/-/raw/master/src/loadsave.c>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 233
