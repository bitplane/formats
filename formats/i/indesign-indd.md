---
id: indesign-indd
name: "Adobe InDesign document (INDD)"
also_known_as: ["INDD", "InDesign Template", "InDesign Book", "INDB", "InDesign Library", "INDL"]
kinds: ["document, catalogue or container", "vector"]
extensions: ["indd", "indt", "ind", "indb", "indl"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Adobe"]
first_released: "1999"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Adobe_InDesign) for the first version of InDesign; 1999-08-31"
registry_ids:
  just_solve: "InDesign INDD"
  pronom: ["x-fmt/450", "fmt/1628", "fmt/1629", "fmt/1630", "fmt/196", "fmt/548", "fmt/549", "fmt/550", "fmt/551", "fmt/1631", "fmt/552", "fmt/1632", "fmt/1633", "fmt/1634", "fmt/1635", "fmt/1636", "fmt/1637", "fmt/1638", "fmt/1639", "fmt/1640", "fmt/1941", "fmt/1942", "fmt/1191", "fmt/1192"]
  wikidata: ["Q59914742", "Q105857675"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "versions"]
---

# Adobe InDesign document (INDD)

The documents of Adobe InDesign, a program for laying out books, magazines and leaflets. A file is a small database with pages of 4,096 bytes. In it lie the objects of the document: spreads, frames, outlines, texts, styles, colours and placed pictures. Templates (`.indt`) are built in the same way.

Adobe hasn't documented the format, but its own open source code shows how to find the XMP text in it. The project indd-utils worked out most of the rest by comparing documents with the [IDML files](../i/indesign-idml.md) made from them.

## How to recognise it

The first 16 bytes are `06 06 ED F5 D8 1D 46 E5 BD 31 EF E7 FE 74 B7 1D`, followed by the text `DOCUMENT`. The same begins again at 1000h.

Files of InDesign 1.0 and 1.5 don't have the 16 bytes. In them, `DOCUMENT` is at 5Ch.

Two other kinds of file begin with the same 16 bytes and then have another word: `BOOKBOOK` in a book (`.indb`), and `LIBRARY4` in a library (`.indl`). Older libraries have `LIBRARY2`.

## Versions and variants

| Version | What differs |
|---|---|
| 1.0, 1.5 | another container, not worked out |
| 2.0 | the first with the 16 bytes; strings in the objects begin with 1 instead of 2 |
| 3.0, 4.0 | the matrix and the size of a page are in the chunks 151h and 154h, not in 5CCh and 5DDh; some more differences |
| up to 7.5 | the settings of the document are built differently |
| later | as described here |

indd-utils says that it converts 3.0 to 21.6.

| Inner version | InDesign | Year |
|---|---|---|
| 1.0, 1.5 | 1.0, 1.5 | 1999, 2001 |
| 2.0 | 2.0 | 2002 |
| 3, 4, 5, 6 | CS, CS2, CS3, CS4 | 2003, 2005, 2007, 2008 |
| 7, 7.5, 8 | CS5, CS5.5, CS6 | 2010, 2011, 2012 |
| 9, 10, 11, 12 | CC, CC 2014, CC 2015, CC 2017 | 2014, 2014, 2015, 2016 |
| 13 to 20 | CC 2018 to CC 2025 | 2017 to 2024, one each year |

These years come from the file formats wiki.

A book is a list of documents that share styles, swatches and master pages. A library keeps pictures and other objects for use in more than one document.

The byte at 18h gives the order of the bytes inside the objects: 1 = low byte first, 2 = high byte first. The database around them always has the low byte first.

## What opens it

| Program | What it does |
|---|---|
| [indd-utils](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/README.md) (Rust, AI-written) | turns documents into IDML |
| [XMP Toolkit](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/InDesign_Handler.cpp) (C++, by Adobe) | reads and changes the XMP text only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The head of the file](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/header.md), [the container](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/container.md), [the database](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/database.md), [the objects](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/objects.md) and [files with the high byte first](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/big-endian.md), all from indd-utils. For most statements they say in how many files it was checked. [How the work was done](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/CLEANROOM.md): with an AI model, from files alone, without the program and without the development kit for InDesign.
- [Adobe's own reader for the XMP text](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/InDesign_Handler.cpp): the outer container.
- [InDesign INDD](http://fileformats.archiveteam.org/wiki/InDesign_INDD), [InDesign Book](http://fileformats.archiveteam.org/wiki/InDesign_Book) and [InDesign Library](http://fileformats.archiveteam.org/wiki/InDesign_Library) on the file formats wiki: versions, years and first bytes.
- PRONOM: [book](https://www.nationalarchives.gov.uk/PRONOM/fmt/1191), [library](https://www.nationalarchives.gov.uk/PRONOM/fmt/1192).
- [inddver.py](https://gist.github.com/monokano/31876b3f96e0c92e8a61fdc540d69dc9): a short Python script that finds the version of a document, book or library.

## Samples

None recorded yet.

## Original software

- [Adobe InDesign on Wikipedia](https://en.wikipedia.org/wiki/Adobe_InDesign): first released on 31 August 1999.

## Related formats

- [InDesign Markup Language (IDML)](../i/indesign-idml.md): the open form of the same documents.
- [InDesign Interchange (INX)](../i/indesign-interchange.md): the older XML form.
- [Scribus](../s/scribus.md), [DesignCraft document](../d/designcraft.md): documents of other layout programs.

## Technical specification

**Container.** The file is a multiple of 4,096 bytes long. The first two pages of 4,096 bytes are two versions of the head, and the one with the higher counter is valid.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | fixed bytes |
| 10h | 8 | `DOCUMENT` |
| 18h | 1 | order of the bytes in the objects |
| 1Dh | 4 | main version of InDesign, in this order |
| 21h | 4 | minor version |
| 108h | 8 | counter, low byte first |
| 118h | 4 | number of database pages including the two heads, low byte first |

After the database pages come objects in one piece, almost always only the XMP text. Such an object has 32 bytes before and after it: 16 fixed bytes, then number, class, length and a checksum with 4 bytes each, low byte first. Before the object the fixed bytes are `DE 39 39 79 51 88 4B 6C 8E 63 EE F8 AE E0 DD 38`, after it `FD CE DB 70 F7 86 4B 4F A4 D3 C7 28 B3 41 71 06`. The XMP text itself begins with its length in 4 bytes, in the byte order of the objects.

**Database.** The last 12 bytes of every page say what kind of page it is (4 bytes) and, for some kinds, which logical number it has (4 bytes). The trees below use logical numbers:

1. The valid head has at 3A8h the physical number of the directory (kind 4). From its byte 80h on, it lists the tables (kind 5).
2. A table lists, also from 80h on, the physical pages for 989 logical numbers. 0 means that there is none.
3. At B7Ch the head has the logical number of the root of the object tree, at B80h that of the class tree.
4. An inner page of a tree (kind 7) has the number of its children, the first child, and then for each further child a key of 8 bytes (part, object number) and the child.
5. A leaf (kind 6) has the number of entries and then 16 bytes per entry: part (counted from 1), object number, length, page.

If the length is below 10000h, the part is at the start of the physical page (kind 8) with that number. Otherwise the upper 16 bits of the length are the number of a record and the lower 16 bits its size, and the page is a logical one (kind 9) that holds several records. In such a page, the place of record *s* is at FDCh − 4 × *s*. A record begins with its length and its number, 2 bytes each. If the highest bit of the number is set, the first 8 bytes of the content say where the record goes on, and the rest of them is its first piece.

All parts of an object, joined in order, are its content. In the class tree, the field for the length holds the class of the object.

**Objects.** The content of an object is a row of chunks: number (4 bytes), length (4 bytes), data. Lists of objects are a 4-byte count and the object numbers. A matrix has six 8-byte floating point numbers *a b c d tx ty*, as in IDML. Object 1 is the document, and its chunk 501h lists the spreads.

| Class | Object |
|---|---|
| 201h | text |
| 302h | layer |
| 401h | group |
| 501h | spread |
| 50Fh | page |
| 1401h | master spread |
| 6201h | frame, shape or line |
| 1702h, 2501h, 6601h, 6639h | placed picture, PDF, EPS, SVG |
| 1F05h | colour |
| 129h | raw data without chunks |

**Outlines.** Chunk 151h of a frame is its matrix, and chunk 15Bh names the spread, the object around it and the objects in it. Chunk 162Bh is the outline: the number of parts, then for every part the number of points, the points, and 2 bytes that are 1 if the part is open. A point begins with a 4-byte kind. Kind 2 has only the point (x, y). Kinds 0 and 1 have three pairs: handle on the way in, point, handle on the way out. All are 8-byte floating point numbers in points of 1/72 inch.

**Colours.** Chunk 1F01h of a colour has the colour space (5 = RGB, 6 = CMYK, 7 = Lab, 14 = HSB), a 2-byte count and the values as 8-byte floating point numbers. RGB, CMYK and HSB are fractions from 0 to 1.

**Placed pictures.** A picture is a child of its frame, with a matrix (151h) and its box: left, top, right, bottom (1633h). Usually the file is only linked. If it is embedded, an object of class 129h holds the whole file. Chunk 170Dh leads to a preview, mostly TIFF, JPEG or PNG. In some documents, pasted pictures are kept only there, in a simple form: the text `EPSImage`, then bytes per row, width, height, bits per channel and channels (4 bytes each, low byte first), and the pixels.

## Open questions and notes

- The outer container is confirmed by Adobe's own source code. Everything about the database and the objects comes from one project, and no second reader was found.
- The checksum at the end of every page isn't worked out.
- indd-utils lists many settings whose place in the file isn't known yet.
- What comes after the head of a book or a library wasn't looked at. Packages weren't looked at either.
- Still to find: the container of versions 1.0 and 1.5

## Sources

- Date: <https://en.wikipedia.org/wiki/Adobe_InDesign>
- [The head of the file](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/header.md)
- [the container](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/container.md)
- [the database](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/database.md)
- [the objects](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/objects.md)
- [files with the high byte first](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/docs/format/big-endian.md)
- [How the work was done](https://github.com/storytold/indd-utils/blob/368a72e486749bf9689857d6fdc85292ebe017aa/CLEANROOM.md)
- [Adobe's own reader for the XMP text](https://github.com/adobe/XMP-Toolkit-SDK/blob/7093513bd3caaad29da01db0f275d88a39d6bcc2/XMPFiles/source/FileHandlers/InDesign_Handler.cpp)
- [InDesign INDD](http://fileformats.archiveteam.org/wiki/InDesign_INDD)
- [InDesign Book](http://fileformats.archiveteam.org/wiki/InDesign_Book)
- [InDesign Library](http://fileformats.archiveteam.org/wiki/InDesign_Library)
- [PRONOM: InDesign Book](https://www.nationalarchives.gov.uk/PRONOM/fmt/1191)
- [PRONOM: InDesign Library 4](https://www.nationalarchives.gov.uk/PRONOM/fmt/1192)
- [inddver.py](https://gist.github.com/monokano/31876b3f96e0c92e8a61fdc540d69dc9)
