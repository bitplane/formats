---
id: kudos-thumbnail-database
name: "Kudo image catalogue (KDB, KDN)"
also_known_as: ["Kudos thumbnail database", "KdoS", "Kdb2", "KroC"]
kinds: ["document, catalogue or container"]
extensions: ["kdb", "kdn", "kdo", "hsn", "hsh"]
mime_types: []
platforms: ["Classic Mac OS", "Windows"]
developers: ["Imspace Systems Corporation"]
first_released: "<=1993"
date_basis: "sourced limit: a CD with Kudo catalogues"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "reverse engineering"]
---

# Kudo image catalogue (KDB, KDN)

Catalogues of the Kudo programs by Imspace, for the Macintosh and for Windows. A catalogue has a small picture for each file on a disk, with its name and place, so that the user can look through the disk by eye. Some CDs with photos brought one along, with a version of the program that can only read it.

## How to recognise it

| File | Start, or other sign |
|---|---|
| `.kdb` on Windows | 49 49 00 00 00 00 18 00 (hexadecimal) in the files opened here. TrID's list has 4E 47 00 00 00 01 18 00 instead |
| `.kdn` | 65 65 02 00, and `KHD` at offset 36, in the one file opened here |
| `.hsh` | `FASH`, by TrID's list |
| on the Macintosh | none in the file itself. The system knows it by its type: `.KDB`, `Kdb2` or `KroC`. A type of `APPL` with the maker `KdoS` is a program that holds such a catalogue. In a MacBinary file the type stands at offset 65 |

The ending `.kdo` comes from a list of endings only.

## Versions and variants

- `.kdb` on the Macintosh and `.kdb` on Windows: not packed, with a different layout
- `.kdn`: packed. The program for Windows calls it "compressed Kudo Katalogs", and `.kdb` "non compressed"
- `.hsn` and `.hsh`: data for searching that belong to a catalogue

## What opens it

| Program | What it does |
|---|---|
| Kudo (Mac OS and Windows, closed) | makes and shows catalogues. A version that only reads them stands on some CDs |
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | takes the pictures out of a catalogue of the Macintosh, from a MacBinary file |

This comes from the source, the documentation or the format list of each tool. For Windows no open reader was found.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/archives/kudosdb.rs`: a reader for the files of the Macintosh
- TrID's definitions of [`.kdb`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kdb-kudo.trid.xml), from 62 files, and [`.hsh`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/k/kudo-hsh.trid.xml), from 63 files

## Samples

- [America: From Sea to Shining Sea](https://archive.org/details/CDRM1131190) (1993): `.kdb` files in the folders `CATALOGS` and `DEMOS`, inside a 7z archive
- [Kudo Internet Multimedia Suite 5](https://archive.org/details/kudo-ims-5): `Sample.kdn` and `Sample.hsn` in the folder `Catalogs` of `KudoIMS5.zip`

## Original software

- [Kudo Internet Multimedia Suite 5](https://archive.org/details/kudo-ims-5) for Windows at the Internet Archive
- [America: From Sea to Shining Sea](https://archive.org/details/CDRM1131190) (1993) at the Internet Archive: a CD with photos and the Kudo for Windows that only reads
- [Creative Backgrounds](https://archive.org/details/creative-backgrounds-mac) (1993) at the Internet Archive: a CD for the Macintosh with a Kudo catalogue

The programs were not run.

## Related formats

None known.

## Technical specification

### KDB on Windows

This was worked out from two catalogues with ten entries each. The sizes of three larger ones fit it too. Numbers have the low byte first.

The file starts with 24 bytes: 49 49 00 00 00 00 18 00, and then zeros. The entries follow up to the end, 16,042 bytes each:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 14,400 | picture: 120 × 120 pixels, one byte each, not packed. The **bottom** row comes first |
| 14,400 | up to 33 | name without its ending, closed by a zero byte |
| 14,433 | | path of the file, closed by a zero byte |
| 14,946 | up to 33 | name of the disk |
| 14,979 | 4 | time of the file, in seconds since 1970 |
| 14,983 | 4 | the same time again |
| 14,987 | | ending, such as `.TIF` |
| 16,020 | 4 | size of the file |
| 16,026 | 2 each | left, top, right and bottom of the picture in the square |

What lies around the picture in the square is grey, number 7. The table of colours is not in the file, and it isn't known which one the program uses.

### KDN

This was worked out from one catalogue with 19 entries, all of which were read to the end. Numbers have 4 bytes, low byte first, unless the table says something else. Places in the file count from the end of the header.

**Header**, 556 bytes:

| Offset | Meaning |
|---|---|
| 0 | 65 65 02 00 |
| 6 | size of the header, 556 |
| 36 | `KHD` and a zero byte |
| 44 | number of entries, three times |
| 112 | place of the index |
| 132 | place and size of a list that puts the entries in order |
| 140 | place and size of a second list of this kind |

**Index.** Each entry has 8 bytes: its place, and a number that is 0 or 2. In the sample there is room for 35. Only the first 19 are in use, and the others lead to old data.

**Entry.** The places in it count from its own start:

| Offset | Meaning |
|---|---|
| 0 | not known |
| 4 | `KRC` and a zero byte |
| 8 | size in use |
| 12 | size taken up |
| 20 | number of the entry |
| 24 | length and place of the notes |
| 32 | length and place of the path |
| 56 | packed size of the picture |
| 60 | full size, 14,400 |
| 64 | 3 |
| 68 | place of the packed picture |
| 72 | 8 |
| 76 | name without its ending |
| 144 | name of the disk |
| 178 | time of the file, twice, in seconds since 1970 |
| 186 | ending |
| 194 | size of the file |
| 198 | left, top, right and bottom of the picture in the square |
| 222 | width and height of the original, or 0 if not known |
| 246 | notes, path and packed picture |

**Picture.** It has 120 × 120 pixels, the bottom row first, and is packed with a kind of LZSS. The ring has 4,096 bytes, is filled with zeros, and writing starts at 4,078. A byte with 8 flags comes before each 8 pieces, lowest bit first. With a 1 the next byte is a pixel. With a 0 two bytes follow:

- place in the ring: the first byte, and the upper half of the second as the top 4 bits
- length: the lower half of the second byte + 3

### KDB on the Macintosh

This is the reading of NihAV EOFDEC. The offsets start at the beginning of the file itself. In a MacBinary file 128 bytes come before it. The file starts with 4 unknown bytes. Then the entries follow up to the end. Each has 16,010 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 20 | unknown |
| 20 | 14,400 | picture: 120 × 120 pixels, one byte each, the top row first, not packed |
| 14,420 | up to 256 | name. It ends at the first byte that isn't a letter, digit or sign |
| | | unknown, up to 16,010 |

The colours are the [usual 256 of the Macintosh](../m/mac-icon-resources.md), in which 0 is white and 255 black.

## Open questions and notes

- The table of colours on Windows
- What the files with 4E 47 at the start are. None was opened
- The part on the Macintosh rests on one reader
- Of the `.hsn` file it is only known that `HASHBLK` stands at offset 160 in the sample

## Sources

- Date: [America: From Sea to Shining Sea](https://archive.org/details/CDRM1131190), whose text file on Kudo is of October 1993
- [America: From Sea to Shining Sea](https://archive.org/details/CDRM1131190): two catalogues, three of the photos, and the text file
- [Kudo Internet Multimedia Suite 5](https://archive.org/details/kudo-ims-5): `Sample.kdn`, `Sample.hsn` and the settings of the program
- [Creative Backgrounds](https://archive.org/details/creative-backgrounds-mac): what the page says about the CD
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
