---
id: ming-fdb
name: "Ming font (FDB)"
also_known_as: ["FDB"]
kinds: ["font"]
extensions: ["fdb"]
mime_types: []
platforms: ["Linux", "Windows"]
developers: ["Opaque Industries"]
first_released: "<=2001"
date_basis: "sourced limit: the tool that makes the files has been in the project's source since February 2001"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Ming font (FDB)

A font taken out of a Flash film, for Ming, a free library that makes Flash films from programs. The file holds one font block of the SWF format, with a short signature of its own in front. The tool `makefdb` makes such files from any Flash film that has fonts in it.

## How to recognise it

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | `66 64 62 30` | `fdb0` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [libming](https://github.com/libming/libming) | reads the files as fonts for new films; `makefdb` makes them and `listfdb` shows what is in them |

## Documentation

- [`listfdb.c`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/util/listfdb.c) and [`outputfdb.c`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/util/outputfdb.c): a reader and a writer of the files
- [Manual page of `listfdb`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/docs/man/listfdb.1), 2009
- [Manual page of `makefdb`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/docs/man/makefdb.1)
- [Manual page of `newSWFFont_fromFile`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/docs/man/newSWFFont_fromFile.3)

## Samples

- [`font01.fdb`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/test/Media/font01.fdb) and [`font-kerntest.fdb`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/test/Media/font-kerntest.fdb), among the tests of libming
- [`_sans.fdb`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/perl_ext/common/_sans.fdb), with the Perl part

## Original software

- [libming](https://github.com/libming/libming): the source is public

## Related formats

- [SWF](../s/swf.md): the films that the fonts come from and go into

## Technical specification

The low byte comes first. After the signature:

| Size | Meaning |
|---|---|
| 1 | flags |
| 1 | not used; `listfdb` skips it |
| 1 | length of the name |
| as given | name of the font |
| 2 | number of glyphs |
| 2 or 4 each | place of each glyph, and last the place of the table of characters |
| varies | outlines of the glyphs, as shape records of SWF |
| 1 or 2 each | table of characters: the code for each glyph |

If flag 80 is set, measures for setting text follow: the height above and below the line, the space between lines, the width and the box of each glyph, and pairs of letters with their kerning.

| Flag | Meaning |
|---|---|
| `80` | has the measures |
| `40` | Shift-JIS |
| `20` | Unicode, by the source of `listfdb` |
| `10` | ANSI |
| `08` | places have 4 bytes, not 2 |
| `04` | character codes have 2 bytes, not 1 |
| `02` | italic |
| `01` | bold |

## Open questions and notes

None recorded yet.

## Sources

- [`listfdb.c`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/util/listfdb.c)
- [`outputfdb.c`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/util/outputfdb.c)
- [Manual page of `listfdb`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/docs/man/listfdb.1)
- [Manual page of `makefdb`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/docs/man/makefdb.1)
- [Manual page of `newSWFFont_fromFile`](https://github.com/libming/libming/blob/04aee52363688426eab74f5d6180c149654a6473/docs/man/newSWFFont_fromFile.3)
