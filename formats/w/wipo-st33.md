---
id: wipo-st33
name: "WIPO ST.33 facsimile file"
also_known_as: ["WIPO Standard ST.33", "US Patent Image", "Yellow Book"]
kinds: ["fax or scanned page"]
extensions: ["pat"]
mime_types: []
platforms: []
developers: ["World Intellectual Property Organization (WIPO)"]
first_released: "<=1999"
date_basis: "sourced limit: revision adopted on 12 February 1999; an older version existed"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "second reader", "MIME type"]
---

# WIPO ST.33 facsimile file

The way in which patent offices sent each other scanned patents, first of all on magnetic tape. Each page, or each drawing on a page, is a black and white picture packed like a Group 4 fax, cut into records that each repeat the number of the patent and the size of the picture.

## How to recognise it

No magic number. Each record starts with 256 bytes of numbers and EBCDIC text. At offset 4 stands the length of the record in five EBCDIC digits (`F0` to `F9`), and it is 4 less than the binary length before it.

## Versions and variants

| Version | Mark in item 43.1 |
|---|---|
| first version | anything else, also spaces |
| revision of 1999 | `V20` |

The US patent office calls its own files "Yellow Book".

## What opens it

No program for current systems was found.

| Program | What it does |
|---|---|
| Image Alchemy 1.10 (closed, 1997) | reads and writes "US Patent Image" files with one or more pages, packed as Group 3 or Group 4. This is probably the same format |

## Documentation

- [WIPO Standard ST.33](https://www.wipo.int/export/sites/www/standards/en/pdf/03-33-01.pdf), revision of February 1999, with a worked example of eight pages
- [Image Alchemy 1.10 Addendum](https://archive.org/details/manualzilla-id-5942068) (1997), page 50: on "US Patent Image"

## Samples

None recorded yet.

## Original software

None known: the files went between the computers of patent offices.

## Related formats

- The picture data is that of [TIFF](../t/tiff.md) files with Group 4 compression, and of the T.6 recommendation for fax machines.

## Technical specification

A file is a row of physical records. Each has a prefix of 256 bytes and then picture data; it is at most 19,996 bytes long, so it holds up to 19,740 bytes of data. One picture may run over several records, and a record never holds two pictures.

Type B is a binary number, highest byte first in the examples. Type C is EBCDIC text or digits.

| Offset | Bytes | Type | Item | What |
|---|---|---|---|---|
| 0 | 4 | B | 0 | length of the record, with these 4 bytes |
| 4 | 5 | C | 1 | length of the record, without the 4 bytes before |
| 9 | 2 | C | 2 | patent office that published the document |
| 11 | 2 | C | 3 | kind of document |
| 13 | 8 | C | 4 | last 8 characters of the document number |
| 21 | 4 | C | 5 | page number |
| 25 | 4 | C | 6 | frame number |
| 29 | 2 | B | 7 | number of this record within the frame |
| 31 | 2 | C | 8, 9.1 | characters 9 and 10 of the document number, counted from the right |
| 33 | 4 | C | 9.2 | correction code |
| 37 | 12 | C | 9.3 | full document number |
| 49 | 2 | C | 9.4 | others |
| 51 | 20 | C | 10 | for the office's own use |
| 71 | 2 | C | 11 | office that made the record |
| 73 | 6 | C | 12 | date of scanning, YYMMDD |
| 79 | 1 | C | 13 | `N` new, `R` replacement, `D` deletion |
| 80 | 4 | C | 14 | number of pages |
| 84 | 4 | C | 15 | number of the last frame on this page |
| 88 | 2 | B | 16 | number of records in this frame |
| 90 | 1 | C | 17 | 1 = addition to an earlier document |
| 91 | 6 | C | 18, 19 | height and width of the paper in mm, 3 digits each |
| 97 | 8 | C | 20.1 | date of scanning, CCYYMMDD |
| 105 | 8 | C | 20.2 | date of publication, CCYYMMDD |
| 113 | 4 | C | 20.3 | others |
| 117 | 20 | C | 21 | for the office's own use |
| 137 | 7 | C | 22 to 28 | one digit each, 1 = is on this page: bibliographic data, claim, drawing, amendment, description, abstract, search report |
| 144 | 20 | C | 29 | others |
| 164 | 20 | C | 30 | for the office's own use, such as patent classes |
| 184 | 1 | C | 31 | `I` = picture |
| 185 | 2 | C | 32 | `M2` = CCITT Group 4 |
| 187 | 2 | C | 33 | K factor, 99 = infinite |
| 189 | 2 | C | 34 | lines per mm: 08, 12 or 16 (200, 300 or 400 dpi) |
| 191 | 6 | C | 35, 36 | height and width of the frame in mm, 3 digits each |
| 197 | 4 | C | 37 | number of lines |
| 201 | 4 | C | 38 | pixels per line |
| 205 | 1 | C | 39 | rotation code |
| 206 | 8 | C | 40, 41 | x and y of the frame, from the top left corner of the page, in tenths of a mm |
| 214 | 1 | C | 42 | `M` missing, `R` replacement |
| 215 | 3 | C | 43.1 | `V20` |
| 218 | 4 | B | 43.2 | length of the picture data in all records of the frame |
| 222 | 12 | C | 43.3 | others |
| 234 | 20 | C | 44 | for the office's own use |
| 254 | 2 | B | 45 | length of the picture data in this record |
| 256 | varies | B | 46 | picture data |

Offsets were added up from the lengths in the standard.

On mainframes the first four bytes are used by the system and hidden from programs. In the example, a record of 5,016 bytes has `13 98 00 00` there: the length is in the first two bytes.

### Pages and frames

A frame is a whole page (frame number 0000) or a rectangle on it. The numbering of parts leaves gaps, such as 0100, 0200, 0210, from left to right and top to bottom. A document ends with the record whose sequence number, frame number and page number are all equal to the totals in the prefix.

### Picture data

- Two colours, packed with CCITT Group 4 (T.6), without the uncompressed mode. The line above the first counts as white.
- The highest bit of a byte comes first.
- The picture ends with the end code `000000000001 000000000001`, filled up with zero bits to a whole byte.
- Items 37 and 38 give the number of lines and the number of pixels per line. In the examples they are the size in millimetres times the resolution.

## Open questions and notes

- That files with the ending `.pat` are in this format is a guess: a list of formats has "US Patent Image" with this ending and nothing more, and the US patent office only names a "Yellow Book (Image Data File) format". Its files may differ.
- What the rotation codes mean is only shown by drawings in the standard.
- Example 1 has the digit 1 as data type where the text asks for the letter I.
- Image Alchemy also gives "US Patent Image" the ending `.pat`, and says that the US patent office made the format and stores its data in it.

## Sources

- Name "Yellow Book": [USPTO patent file layout](https://www.uspto.gov/sites/default/files/documents/patentlayoutv4.txt)
- Ending: [Logipole format list](https://www.logipole.com/formats-g-en.htm)
- [WIPO Standard ST.33](https://www.wipo.int/export/sites/www/standards/en/pdf/03-33-01.pdf)
- [Image Alchemy 1.10 Addendum](https://archive.org/details/manualzilla-id-5942068)
