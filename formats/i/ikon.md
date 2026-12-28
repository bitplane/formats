---
id: ikon
name: "Ikon"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: ["Bell Labs"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Ikon"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Ikon

The ikon image format was created in 1985 by Bell Labs for use in the `vismon` program. (source: Pike, R.; Presotto, D. L. (1985). ["Face the Nation"](https://archive.org/details/1985-proceedings-summer-portland/page/81). Summer Conference Proceedings, Portland 1985. USENIX Association, pp. 81–86.) It was in use since at least 1985-02. (source: AT&T Bell Laboratories (1985-02). ["Sysmon(9.1)"](https://archive.org/details/unixtimesharingsystemprogrammersmanualeighthedition/page/n667) Unix Time Sharing System: Programmer's Manual, Eighth Edition, Volume 1.)

The format is readable as ASCII plaintext. It consists of comma-separated big-endian hexadecimal words each prefixed with `0x`. In the words' binary representation, either every bit or every 2 bits represents a pixel. Plan 9 from Bell Labs uses a bit depth of two when the 11th (one-indexed) character is an ASCII comma, with a bit depth of one otherwise. (source: `readface()` in [`/sys/src/cmd/faces/facedb.c` of Plan 9 from Bell Labs](http://9p.io/sources/plan9/sys/src/cmd/faces/facedb.c)) Each pixel is black when all ones, and white when all zeros. Newline characters are significant; each line represents a row of pixels in the image (resulting in constraints on the image's width). Rows go from top to bottom and the pixels within the rows go from left to right.

## How to recognise it

A text file with numbers such as `0x1234` and commas. There is no signature.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [`faces` of plan9port](https://github.com/9fans/plan9port), open source | shows them as the picture of a sender of mail |

This comes from its source. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Plan 9 from Bell Labs](http://p9f.org/)
- compface (see [X-Face](../x/x-face.md))

## Documentation

- Notes: ASCII hexadecimal words, one or two bits per pixel, set out on the wiki page
- [`facedb.c` of plan9port](https://github.com/9fans/plan9port/blob/fa325e9b42b0bdfb48857d1958d9fb7ceac55151/src/cmd/faces/facedb.c): the function `readface` reads the format

## Samples

None recorded yet.

## Original software

- [Plan 9](http://p9f.org/), open source

## Related formats

None recorded yet.

## Technical specification

Text: numbers of 16 or 32 bits in hexadecimal, with commas between them. Each bit, or each pair of bits, is one pixel (ArchiveTeam wiki).

## Open questions and notes

- compface takes ikon input, per a 1999 faces mailing-list post
- a published layout exists, so this is a reader to write and not a puzzle

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Ikon>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ikon), CC0
- <https://www.cs.indiana.edu/ftp/faces/mailing_list/1999-html/0001.html>
- [`facedb.c` of plan9port](https://github.com/9fans/plan9port/blob/fa325e9b42b0bdfb48857d1958d9fb7ceac55151/src/cmd/faces/facedb.c)
