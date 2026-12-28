---
id: kontron
name: "KONTRON"
also_known_as: ["IMG"]
kinds: ["scientific or geospatial"]
extensions: ["img"]
mime_types: []
platforms: []
developers: ["Kontron"]
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: perhaps 1990"
registry_ids:
  just_solve: "KONTRON"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# KONTRON

A 256-colour picture format linked to image analysis systems by the German company Kontron, used with electron microscopes. It is close to the [Zeiss BIVAS](../z/zeiss-bivas.md) format, and where one ends and the other starts is not clear.

## How to recognise it

Files begin with `01 00 47 12 6D B0`. The extension `.img` is shared with many other formats.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| GrafX2 | reads and writes, as "img". Its source says it took the format from the program PV |
| XnView | named in its format list; may want the extension `.dta` |
| PV (DOS, W. Wiedmann) | named by the ArchiveTeam wiki |
| Konvertor | named by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description by the maker was found. The layout comes from [GrafX2's source](https://gitlab.com/GrafX2/grafX2/-/raw/master/src/fileformats.c).

- The PV documentation (`w-wiedmann.homepage.t-online.de/pveinfo.htm`) and the em2em manual, both named by the ArchiveTeam wiki, are gone from their addresses.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Zeiss BIVAS](../z/zeiss-bivas.md)

## Technical specification

From GrafX2; numbers are little-endian:

| Offset | Size | Field |
|---|---|---|
| 0 | 6 | `01 00 47 12 6D B0` |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 118 | not used by GrafX2 |
| 128 | 768 | 256 colours, 3 bytes each |
| 896 | | pixels, 1 byte each, uncompressed |

## Open questions and notes

- That GrafX2's "img" is the Kontron format is the ArchiveTeam wiki's statement. GrafX2 itself doesn't name Kontron.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KONTRON), CC0
- <https://gitlab.com/GrafX2/grafX2/-/raw/master/src/loadsave.c>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 233
- [GrafX2: `fileformats.c`](https://gitlab.com/GrafX2/grafX2/-/raw/master/src/fileformats.c)
