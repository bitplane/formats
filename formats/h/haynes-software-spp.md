---
id: haynes-software-spp
name: "Haynes Software sprite archive"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spp"]
mime_types: []
platforms: []
developers: ["Haynes Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["haynesSoftwareSpriteArchive"]
opened_by: "open tool"
status: researched
needs: ["original software", "date", "specification", "second reader"]
---

# Haynes Software sprite archive

A file with pictures in 256 colours, each with a palette. The file begins with a copyright line of Haynes Software.

## How to recognise it

The file begins with the text `Copyright (c) Haynes Software 19`, which goes on with the rest of the year.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV game tool](https://nihav.org/game_tool.html) | takes the pictures out as PPM files |
| [dexvert](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/archive/haynesSoftwareSpriteArchive.js) | knows the file and hands it to the NihAV game tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/archives/spp.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Haynes" together with "software", "interactive" and "CD". No site of the maker is known.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Table**, from 0x80, 32 bytes for each picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number; 0 in the last entry |
| 2 | 4 | offset of the palette |
| 6 | 4 | offset of the picture |
| 10 | 22 | unknown |

The entry with the number 0 also has a picture.

**Palette.** 3 bytes for each colour, red, green and blue, from 0 to 63. It ends where the picture begins, so it can have fewer than 256 colours.

**Picture:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | height |
| 2 | 2 | width |
| 4 | 4 | width × height + 4 |
| 8 | 4 | unknown |
| 12 | | the pixels, 1 byte each, from the top row down |

The pixels aren't packed. The reader takes pictures of up to 320 × 240 pixels.

## Open questions and notes

- A search of the web and of the code on GitHub found no game that has such files, and no second description.
- The reader starts with the palette of the picture before it. A picture with a short palette keeps the other colours of that one.
- Still to find: the program or game that used it
- Still to find: meaning of the 22 unknown bytes of each entry

## Sources

- Date: no source
- [NihAV game tool](https://nihav.org/game_tool.html)
- [NihAV game tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [dexvert, `haynesSoftwareSpriteArchive.js`](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/archive/haynesSoftwareSpriteArchive.js)
