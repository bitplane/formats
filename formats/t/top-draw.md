---
id: top-draw
name: "Top Draw"
also_known_as: []
kinds: ["vector"]
extensions: ["tdr", "tds"]
mime_types: []
platforms: ["Windows"]
developers: ["Top Software"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Top Draw"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["topDrawDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering", "documentation"]
---

# Top Draw

Top Draw is a vector graphics editor for Windows 3.1. It was developed by Top Software, of Conifer, Colorado.

It has a native .TDR vector graphics file format. It also has a .TDS "Shapes" file format (a vector-based clip art library).

There was a major change to the TDR format at some point, apparently at v3.00.

## How to recognise it

TDR v3.x format: Files apparently start with bytes `8e 00 54 6f 70 20 44 72 61 77 00`. This contains the ASCII string "`Top Draw`".

TDR old format: Undetermined. Note that files start with three length-prefixed text fields.

TDS: Undetermined.

Names other tools give it: `Top Draw Drawing`.

## Versions and variants

There are an older and a newer kind of `.tdr` file; the change seems to have come with version 3.00. The program is known in versions 1.0 to 3.10, linked above.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Top Draw (Most or all of these downloads are evaluation copies.)
  - [v1.0](http://cd.textfiles.com/goldmedal/volume1/WINDOWS/WIN31/TOPDRAW.ARJ)
  - [v1.0a](http://cd.textfiles.com/cream/cream03/screen/topdraw1.zip)
  - v1.0b: [part 1](http://cd.textfiles.com/somuch/smsharew4/WINMM/TOPDR10A.ZIP), [part 2](http://cd.textfiles.com/somuch/smsharew4/WINMM/TOPDR10B.ZIP), [part 3](http://cd.textfiles.com/somuch/smsharew4/WINMM/TOPDR10C.ZIP)
  - v2.0: [part 1](http://cd.textfiles.com/cica/cica9502/disk1/DISC1/DESKTOP/TOPDR20A.ZIP), [part 2](http://cd.textfiles.com/cica/cica9502/disk1/DISC1/DESKTOP/TOPDR20B.ZIP)
  - [v2.01](http://cd.textfiles.com/nightowl/nopv16/001A/TOPDR21.ZIP)
  - [v3.00](http://files.mpoli.fi/unpacked/software/win32/graphics/topdr30.zip/)
  - [v3.10](https://www.sac.sk/download/graph/topdr31.zip)

## Documentation

None found.

## Samples

- Some example files are included with the software. Installation or decompression may be necessary.
- [dexvert samples: topDrawDrawing](https://sembiance.com/fileFormatSamples/image/topDrawDrawing/)
- 5 on DiscMaster
- [dexvert samples: topDrawShapes](https://sembiance.com/fileFormatSamples/archive/topDrawShapes/)

## Original software

- [Top Draw 2.0](https://archive.org/details/TOPDR_zip) (1994), shareware for Windows, on archive.org

The wiki's list above has other versions.

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Top_Draw>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Top_Draw), CC0
- [dexvert: `src/format/image/topDrawDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/topDrawDrawing.js)
- <https://archive.org/details/TOPDR_zip>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
