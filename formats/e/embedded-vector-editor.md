---
id: embedded-vector-editor
name: "Embedded Vector Editor"
also_known_as: []
kinds: ["vector"]
extensions: ["eve", "eve.exe"]
mime_types: []
platforms: ["Windows"]
developers: ["Barry Kauler"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "Embedded Vector Editor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Embedded Vector Editor

Embedded Vector Editor (EVE) is a vector graphics editor for 32-bit Windows. It was developed by Barry Kauler. It was promoted as having a small executable file size.

It has an associated .eve vector graphics format. It also has an "embedded" format (.eve.exe) that seems to be essentially the editor's executable file, with an .eve file concatenated to it.

EVE was originally closed-source freeware. The source code for v3.56 (2003) was released in 2011.

There is also an enhanced version of EVE named EVE Web Edition or EVE WE, which was (originally) commercial software.

## How to recognise it

Compressed EVE files: The last 12 bytes of the file consist of `0xff` (old compression) or `0xfe` (LZP compression), then 7 `0xff` bytes, then the file size (or for .eve.exe format, the size of the embedded part) as a 4-byte little-endian integer.

Uncompressed EVE files: Undetermined.

## Versions and variants

There are at least three kinds of file: packed the old way, packed the new way ("LZP"), and not packed.

## What opens it

| Program | What it does |
|---|---|
| EVE 3.56 (Windows, source released in 2011 under the GPL) | original program: reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [EVE website](https://bkhome.org/archive/eve/)
- [Archived website (2001-07)](https://web.archive.org/web/20010721222105/http://www.myeve.org/)
- [Archived website (2003-09)](https://web.archive.org/web/20030923141127/http://www.goosee.com/)
- [Eve Web Edition website](https://bkhome.org/archive/goosee/evewe/)

## Samples

- Some example files are included in the software distribution.
- Example files for all the formats are included with the source code.

## Original software

- [EVE 3.56](https://www.sac.sk/download/graph/eve356.zip) (2003), 32-bit Windows; writes the format
- [Source code](https://bkhome.org/archive/eve/eve_dev-v3.56-aug2003.tar.gz), in assembly language

## Related formats

None recorded yet.

## Technical specification

There is no description of the drawing commands. EVE's source code is the only full record.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Embedded_Vector_Editor>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Embedded_Vector_Editor), CC0
- [EVE website](https://bkhome.org/archive/eve/)
