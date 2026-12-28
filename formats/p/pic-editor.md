---
id: pic-editor
name: "PIC Editor (Andrei Romanov)"
also_known_as: []
kinds: ["raster"]
extensions: ["pic"]
mime_types: []
platforms: ["DOS"]
developers: ["Andrei Romanov"]
first_released: "~1995"
date_basis: "sourced"
registry_ids:
  just_solve: "PIC Editor (Andrei Romanov)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples"]
---

# PIC Editor (Andrei Romanov)

PIC Editor is a raster graphics editor for DOS, described as a "tool for creating and managing sprite libraries." It was developed by Andrei Romanov, and distributed as shareware.

It has a native .PIC file format, containing one or more images.

## How to recognise it

PIC files made by v1.4 end with a 10 byte trailer, the last 8 bytes of which are ASCII "`pic v1.4`".

## Versions and variants

Only version 1.4 is known.

## What opens it

PIC Editor itself (DOS). No other program was found.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [PIC Editor v1.4](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/GRAPHICS/PIC14.ZIP) ([another copy](https://www.sac.sk/download/graph/pic14.zip))

## Documentation

- PIC.DOC, inside [pic14.zip](https://www.sac.sk/download/graph/pic14.zip), has a section called "The structure of a .pic file"

## Samples

None recorded yet.

## Original software

- [PIC Editor 1.4](https://www.sac.sk/download/graph/pic14.zip) (July 1996); DOS; shareware. The unpaid copy can't work with `.pcx` files. It was not run for this page
- No copy was found on archive.org

## Related formats

None recorded yet.

## Technical specification

From section 8 of PIC.DOC, for version 1.4. A file has three parts:

1. The pictures, one after the other. A pixel is one byte, and nothing is packed. The pixel at *x*, *y* is at *y* × width + *x*.
2. A list with 20 bytes for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | name |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 4 | place of the picture in the file |

3. The last 10 bytes, with the text `pic v1.4`.

The palette isn't in the file. The program can save it in a file of its own; the usual name is `PIC.PAL`.

## Open questions and notes

- PIC.DOC describes the first two of the last 10 bytes only through its formula for the size of the list, pictures × 20 + 10. They may hold the number of pictures
- PNGCrushCS has a request for this format: [issue 853](https://github.com/Hawkynt/PNGCrushCS/issues/853)

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PIC_Editor_(Andrei_Romanov)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PIC_Editor_(Andrei_Romanov)), CC0
- PIC.DOC (28 July 1996), inside [pic14.zip](https://www.sac.sk/download/graph/pic14.zip)
