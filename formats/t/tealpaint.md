---
id: tealpaint
name: "TealPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["pdb"]
mime_types: []
platforms: ["Palm OS"]
developers: ["TealPoint Software"]
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1997"
registry_ids:
  just_solve: "TealPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# TealPaint

TealPaint PDB format is a type of [Palm OS Database](https://fileformats.archiveteam.org/wiki/Palm_OS_Database) file. It is used by the TealPaint application, and contains a bitmap image.

## How to recognise it

ASCII characters `DataTlPt` appear at byte position 60.

## Versions and variants

None recorded. Version 7 of the program has layers, animation and 16-bit colour, but how it stores them was not found.

## What opens it

| Program | What it does |
|---|---|
| TealPoint PicUtil (C source published) | decodes the picture: the maker's own command-line import and export tool, with format documentation |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [TealPoint Software Developer Info](http://www.tealpoint.com/developr.htm) → [TealPaint Utility Source Code](http://www.tealpoint.com/download/dev/paintdev.zip)

## Documentation

- [TealPoint developer page](http://www.tealpoint.com/developr.htm): has the source of PicUtil, a program that reads and writes the files

## Samples

None recorded yet.

## Original software

- [TealPaint](http://www.tealpoint.com/softpnt.htm) for Palm OS

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TealPaint), CC0
- <http://web.archive.org/web/2005/http://www.tealpoint.com/developr.htm>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 441
- <http://www.tealpoint.com/developr.htm>
- <http://www.tealpoint.com/softpnt.htm>
