---
id: pelrock-ssn
name: "SSN film (Alfred Pelrock)"
also_known_as: ["SSN"]
kinds: ["animation"]
extensions: ["ssn"]
mime_types: []
platforms: ["DOS"]
developers: ["Digital Dreams Multimedia"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# SSN film (Alfred Pelrock)

The opening film of the Spanish adventure game Alfred Pelrock. It has 640 × 400 pixels with 256 colours, and each frame is mixed with the one before by exclusive or. Sound and subtitles are in other files.

## How to recognise it

There is no signature. The file is `ESCENAX.SSN`. The byte at offset 8 is the kind of the first block, one of 1, 2, 3, 4 and 6.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ScummVM](https://www.scummvm.org/) | plays it in the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ScummVM: [player](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/pelrock/video.cpp)
- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=Pelrock_cutscene), made after it

## Samples

None recorded yet.

## Original software

- [Alfred Pelrock](https://archive.org/details/alfred-pelrock_202606), DOS, 1997
- [Alfred Pelrock](https://archive.org/details/alfred-pelrock), DOS, Spanish
- [Alfred Pelrock: En busca de un sueño](https://archive.org/details/alfred-pelrock-en-busca-de-un-sueno-cire), DOS, Spanish, the CD set up for DOSBox, with the manual

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file is made of blocks, and each takes a multiple of 20480 bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the block in units of 20480 bytes, with this header |
| 4 | 4 | a size. ScummVM reads it as an offset and doesn't use it |
| 8 | 1 | kind |
| 9 | | data |

| Kind | Data |
|---|---|
| 1 | frame packed with runs |
| 2 | frame made of pieces |
| 3 | end of the film |
| 4 | palette: 256 times red, green and blue from 0 to 63 |
| 6 | wait for 20 ms |

The data of kinds 1 and 2 starts with 4 bytes that hold its length. What follows makes up a picture of 256000 pixels, row by row from the top.

- **Kind 1:** a byte from 0xC0 on tells the number of pixels in its lower 6 bits, and the next byte is their colour. Any other byte is one pixel. This is the way of [PCX](../p/pcx.md).
- **Kind 2:** pieces with the place in the picture (4 bytes), the number of bytes (1) and the bytes. A number of 0 is the end. All other pixels are 0.

The first frame is shown as it is. For every later one the shown picture is old exclusive or new, pixel by pixel.

## Open questions and notes

- ScummVM reads only 3 bytes of the place in kind 2. The highest place is below 0x40000, so the fourth is always 0.
- This rests on one reader. ScummVM calls its support for the game a test version.

## Sources

- Date, maker: [the game at archive.org](https://archive.org/details/alfred-pelrock_202606)
- [player](https://github.com/scummvm/scummvm/blob/64ce4b065f92c5f1c326e9bbf7f793c559a44383/engines/pelrock/video.cpp)
- [description](https://wiki.multimedia.cx/index.php?title=Pelrock_cutscene)
