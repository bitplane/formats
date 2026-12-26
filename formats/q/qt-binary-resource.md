---
id: qt-binary-resource
name: "Qt binary resource file"
also_known_as: ["RCC file", "compiled Qt resource collection"]
kinds: ["document, catalogue or container"]
extensions: ["rcc"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Qt Project"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["samples", "date"]
---

# Qt binary resource file

An archive that programs made with the Qt library load at run time. It mostly holds icons and other pictures of a program, but any file can be in it. The tool `rcc` makes it from a list in XML (`.qrc`).

## How to recognise it

The first four bytes are `qres`.

## Versions and variants

| Version | Difference |
|---|---|
| 1 | 14 bytes for each entry |
| 2 | 22 bytes for each entry: the date of the file is added |
| 3 | the head has one more number, and files can be packed with Zstandard |

The same three tables can also be compiled into a program. They then have no head, and a reader has to be told where they are.

## What opens it

| Program | What it does |
|---|---|
| Qt | reads the files with `QResource::registerResource`, and writes them with the tool `rcc` |
| qrc2zip (Go) | unpacks a file into a ZIP archive, also from a program if the places of the tables are given |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No separate description was found. The page follows the writer in Qt, [rcc.cpp](https://github.com/qt/qtbase/blob/8b951189a93cd7b9ceaaa4fb0baf90de39364aa9/src/tools/rcc/rcc.cpp), its reader, [qresource.cpp](https://github.com/qt/qtbase/blob/8b951189a93cd7b9ceaaa4fb0baf90de39364aa9/src/corelib/io/qresource.cpp), and an independent reader, [qrc](https://github.com/pgaskin/qrc/blob/aa2fe41e9e6ce60f98b8eb7e137abc754cb65431/qrc.go).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [SMPlayer theme and skin](../s/smplayer-theme.md) uses such files.

## Technical specification

All numbers are stored high byte first.

**Head**

| Place | Size | Meaning |
|---|---|---|
| 0 | 4 | `qres` |
| 4 | 4 | version: 1, 2 or 3 |
| 8 | 4 | start of the tree |
| 12 | 4 | start of the data |
| 16 | 4 | start of the names |
| 20 | 4 | from version 3 on: the kinds of packing used in the file (1 zlib, 4 Zstandard) |

The three starts count from the start of the file.

**Tree**

Entries of 14 bytes, or 22 from version 2 on. The first entry is the outermost folder.

| Place | Size | Folder | File |
|---|---|---|---|
| 0 | 4 | place of the name | place of the name |
| 4 | 2 | flags | flags |
| 6 | 4 | number of entries in it | country (2 bytes), then language (2 bytes) |
| 10 | 4 | number of its first entry | place of the data |
| 14 | 8 | date, from version 2 on | date, from version 2 on |

Flags: 1 = packed with zlib, 2 = folder, 4 = packed with Zstandard.

The entries of a folder follow each other. Their first number counts from 0 at the start of the tree. They are sorted by the check number of their names, so that Qt can search quickly.

The date is the number of milliseconds since the start of 1970, in UTC.

**Names**

At the given place, counted from the start of the names: the length in characters (2 bytes), a check number (4 bytes), then the name in UTF-16.

The check number starts at 0. For each character it is multiplied by 16 and the character is added. Then the highest four bits, moved down by 23 places, are combined with it by exclusive or. At the end only the lowest 28 bits are kept. All of this is done with 32 bits.

**Data**

At the given place, counted from the start of the data: the length (4 bytes), then that many bytes.

With flag 1, those bytes are the unpacked length (4 bytes) and a zlib stream. With flag 4 they are a Zstandard stream.

## Open questions and notes

- The same name can appear more than once in a folder, for different countries and languages.
- By default the writer packs a file only if that saves at least 70 percent.

## Sources

- Date: no source
- [rcc.cpp, the writer](https://github.com/qt/qtbase/blob/8b951189a93cd7b9ceaaa4fb0baf90de39364aa9/src/tools/rcc/rcc.cpp)
- [qresource.cpp, the reader](https://github.com/qt/qtbase/blob/8b951189a93cd7b9ceaaa4fb0baf90de39364aa9/src/corelib/io/qresource.cpp)
- [qhash.cpp, the check number](https://github.com/qt/qtbase/blob/8b951189a93cd7b9ceaaa4fb0baf90de39364aa9/src/corelib/tools/qhash.cpp)
- [qrc, reader in Go: rcc.go](https://github.com/pgaskin/qrc/blob/aa2fe41e9e6ce60f98b8eb7e137abc754cb65431/rcc.go)
- [qrc.go](https://github.com/pgaskin/qrc/blob/aa2fe41e9e6ce60f98b8eb7e137abc754cb65431/qrc.go)
- [reader.go](https://github.com/pgaskin/qrc/blob/aa2fe41e9e6ce60f98b8eb7e137abc754cb65431/reader.go)
- [README of qrc](https://github.com/pgaskin/qrc/blob/aa2fe41e9e6ce60f98b8eb7e137abc754cb65431/README.md)
