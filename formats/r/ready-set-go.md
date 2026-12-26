---
id: ready-set-go
name: "Ready,Set,Go! and DesignStudio document"
also_known_as: ["RSG"]
kinds: ["document, catalogue or container", "raster", "vector"]
extensions: ["rsg"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Manhattan Graphics", "Letraset", "Diwan"]
first_released: "1985"
date_basis: "release of version 1"
registry_ids:
  just_solve: "Ready,_Set,_Go!"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Ready,Set,Go! and DesignStudio document

Documents of a page layout program for the Macintosh. Letraset also sold a larger version named DesignStudio. Files have no ending before the last versions. The pictures on the pages are stored in the file as PICT.

## How to recognise it

Look at the first two bytes and, on a Mac, at the type and creator codes:

| Version | Type | Creator | First bytes | Year |
|---|---|---|---|---|
| 1.0.1 | `RSGF` | `MART` | `00 78` | 1985 |
| 2.0 | `RSGI` | `MART` | `00 78` | 1985 |
| 3.0 | `RSGJ` | `MRSN` | `00 1E` | 1986 |
| 4.0 | `RSGK` | `MRSN` | `01 90` | 1987 |
| 4.5 | `RSGR` | `MEMR` | `13 8B` | 1988 |
| DesignStudio 1.0 | `RSGS` | `MRJN` | `13 C9` | 1989 |
| DesignStudio 2.0 | `DSTD` | `MRJN` | `13 E4` | 1991 |
| 6.0.2 | `MG6F` | `MROS` | `17 70` | 1993 |
| 7.0.5 | `MG7F` | `MRDN` | `1B 61` | 1996 |
| 7.2.8, 7.7.8 | `MG6F` | `MROS` | `1B BC` | 2002, 2011 |

In versions 4.0, 4.5, 6 and 7 the number is the version × 100 or × 1000. The table is from [Tyler Thorsted's page](https://preservation.tylerthorsted.com/2026/07/31/ready-set-go/).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| LibreOffice and other programs with libmwaw | the library reads versions 1 to 6 and DesignStudio 2; it has problems with version 7 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Source of libmwaw: [file structure](https://github.com/openkylin/libmwaw/blob/516aad9f59699830882bdde9e8bdaafc0a30ea38/src/lib/ReadySetGoParser.cxx), [objects](https://github.com/openkylin/libmwaw/blob/516aad9f59699830882bdde9e8bdaafc0a30ea38/src/lib/ReadySetGoGraph.cxx), [styles, patterns and colours](https://github.com/openkylin/libmwaw/blob/516aad9f59699830882bdde9e8bdaafc0a30ea38/src/lib/ReadySetGoStyleManager.cxx)
- [Tyler Thorsted: Ready, Set, Go!](https://preservation.tylerthorsted.com/2026/07/31/ready-set-go/), with the first bytes of files of each version
- [ArchiveTeam wiki: Ready, Set, Go!](http://fileformats.archiveteam.org/wiki/Ready,_Set,_Go!)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

From the source of libmwaw. Numbers are big-endian. This page covers versions 1 to 5 (4.5). Versions 6 and 7 and DesignStudio have the same structure with longer records.

### Versions 1 and 2

| Offset | Size | Contents |
|---|---|---|
| 0 | 2 | 0078 (hex) |
| 2 | 120 | print settings of the Mac |
| 122 | 2 | version 1: number of objects. Version 2: number of pages |
| 124 | 2 each | version 2 only: number of objects for each page |
| | | the objects |

Nothing in the header tells version 1 from version 2. The reader tries version 2 first and checks whether the objects make sense.

Sizes in inches have two 16-bit parts: whole inches and 1/10000 inch.

**Object in version 1**

| Size | Contents |
|---|---|
| 2 | 0 last object, 1 text, 3 frame, 4 filled box, 5 picture |
| 2 × 4 | x, y, width, height |
| 4 × 4 | the same in inches; not in type 0 |
| | text: two indents in inches and 40 bytes of tab stops. Frame: line width (2) and grey (2). Filled box: grey (2). Picture: 2 bytes, 0 = no picture |

Type 0 has 26 bytes in all.

**Object in version 2**

| Size | Contents |
|---|---|
| 2 | 1 filled box, 2 frame, 3 picture, 4 text |
| 2 | object number |
| 2 | 28, the length of the next part |
| 2, 2, 2, 2 | type, number twice, 1 |
| 4 × 4 | x, y, width, height in inches |
| 4 | not used by the reader |
| 2 | length n |
| n | filled box: grey (2), form (2). Frame: grey (2), line width (2), form (2). Picture: scale x and y in per cent (2 each), 4 bytes, a 32-bit number that is 0 without a picture, 4 bytes. Text: two indents in inches, 32 bytes of tab stops, then unknown data |

The form is 1 rectangle, 2 rounded rectangle, 3 oval. Grey is 0 for none, 1 for black, up to 4 for light grey.

After a picture object with a picture: 16-bit length and PICT data. After a text object: two parts, each with a 16-bit length:

1. 16-bit length and the characters, filled up to an even number; then a 16-bit length and the styles, 6 bytes each: first character (2), font size (1), style bits (1: 1 bold, 2 italic, 4 underline, 8 outline, 16 shadow), font number (2)
2. 30 bytes for the paragraph; the low 2 bits of byte 4 are 0 left, 1 centre, 2 right, 3 both sides

### Versions 3, 4 and 4.5

**Parts of the file.** Each part has a 32-bit length in front, which does not count itself.

| Version 3 | Versions 4 and 4.5 |
|---|---|
| 2 bytes: version | 2 bytes: version |
| | 2 (version 4) or 5 (4.5) offsets of 32 bits from the start of the file, then other data up to byte 100 |
| document | document |
| print settings, 120 bytes | print settings, 120 bytes |
| pages | pages |
| a list of 32-bit numbers | a list of 32-bit numbers |
| an empty part | the parts at the offsets: styles, glossary, and in 4.5 the colours, colour names and fonts |
| objects | objects |

**Document part**, 134 bytes in version 3, 204 in 4, 392 in 4.5:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | not used by the reader |
| 4 | 2 | first page |
| 6 | 2 | number of page records |
| 8 | 2 | page last shown |
| 10 | 12 | not used |
| 22 | 2 | number of glossary entries |
| 24 | 4 | not used |
| 28 | 6 | versions 4 and 4.5 only: number of styles (2) and 4 bytes |
| 28 or 34 | 4 × 4 | margins in inches, 16.16 fixed point |

**Page record**, 10 bytes in version 3, 14 in 4, 136 in 4.5. The last 2 bytes that are read, at offset 8 or 12, are flags. Bit 0 means that the page shows the master page. The first two records are the master pages, right and left.

**Objects.** They follow page by page. A type of −1 ends the page.

| Size | Contents |
|---|---|
| 2 | type: 0 rectangle, 1 rounded rectangle, 2 oval, 3 picture, 4 text, 5 straight line, 6 sloping line, −1 end |
| 4 | length of the record, counted from the next byte |
| 8 | not used by the reader |
| 4 × 4 | x, y, width, height in inches, 16.16 fixed point |
| 4 | versions 4 and 4.5 only: distance of the text around the object, 16.16 |
| 1 | type again |
| 1 | −1 if selected |
| 1 | −1 if text runs around (version 3) |
| 1 | bits: 0 locked, 1 not printed, 2 text runs around (versions 4 and 4.5) |

For drawn objects:

| Size | Contents |
|---|---|
| 1 | line type |
| 1 | fill pattern, from 1 |
| 1 | line pattern, from 1 |
| 1 | not used |
| 2, 2 | version 4.5 only: fill colour and line colour |
| 2, 2 | rounded rectangle only: width and height of the corners in points |
| 2 × 4 | sloping line only: y and x of the start, y and x of the end, in points from the corner of the box |

Line types in versions 3 and 4 are: 0 to 5 plain lines of 0.75, 1, 2, 4, 6 and 8 points; 6 to 10 dashed lines of 1, 2, 4, 6 and 8 points; 11 to 13 double lines. Version 4.5 adds 0.125, 0.25 and 0.5 points in front, so all numbers are 3 higher. Pattern 39 (version 3) or 48 (versions 4 and 4.5) means none. The patterns of 8 × 8 pixels and the 797 colours are not in the file. They are in the [source](https://github.com/openkylin/libmwaw/blob/516aad9f59699830882bdde9e8bdaafc0a30ea38/src/lib/ReadySetGoStyleManager.cxx). Colours 60 to 79 can be changed. The colour part of the file has them as 20 × 3 numbers of 16 bits for red, green and blue.

For pictures: a 32-bit number that is 0 without a picture, 2 more bytes in version 4.5, the crop (2, 2), the scale in x and y in per cent (2, 2), and other data. If there is a picture, a 32-bit length and PICT data follow the record.

For text, the record also has three numbers at offset 70 (version 3) or 74 of its data: number of this text (2), number of the text before (2) and after (2) in a chain, or −1. In versions 4 and 4.5, the first and last character shown follow the record (4 bytes each). If there is no text before it in the chain, these parts follow, each with a 32-bit length:

1. number of characters (4), 16 bytes, the characters
2. number of styles (4) and the styles
3. tab stops, only if the text has them

A style in version 3 has 26 bytes: first character (4), font (2), indent of the first line, left and right margin in inches (16.16, 4 each), size (1), style bits as above (1), line height in points (1), space after the paragraph (1), alignment (1: 0 left, 1 right, 2 centre, 3 both sides, 4 all lines), 1 byte, letter spacing (1), shift of the baseline (1). Later versions have more fields.

## Open questions and notes

None recorded yet.

## Sources

- [file structure](https://github.com/openkylin/libmwaw/blob/516aad9f59699830882bdde9e8bdaafc0a30ea38/src/lib/ReadySetGoParser.cxx)
- [objects](https://github.com/openkylin/libmwaw/blob/516aad9f59699830882bdde9e8bdaafc0a30ea38/src/lib/ReadySetGoGraph.cxx)
- [styles, patterns and colours](https://github.com/openkylin/libmwaw/blob/516aad9f59699830882bdde9e8bdaafc0a30ea38/src/lib/ReadySetGoStyleManager.cxx)
- [Tyler Thorsted: Ready, Set, Go!](https://preservation.tylerthorsted.com/2026/07/31/ready-set-go/)
- [ArchiveTeam wiki: Ready, Set, Go!](http://fileformats.archiveteam.org/wiki/Ready,_Set,_Go!)
