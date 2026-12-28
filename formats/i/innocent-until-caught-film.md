---
id: innocent-until-caught-film
name: "Film of Innocent Until Caught and Guilty"
also_known_as: []
kinds: ["animation"]
extensions: ["dat"]
mime_types: []
platforms: ["DOS"]
developers: ["Divide By Zero"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the first game"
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

# Film of Innocent Until Caught and Guilty

Films with 256 colours and 320 × 200 pixels from the adventure games Innocent Until Caught (1993) and Guilty (1995). The first frame of each part is packed like a PCX picture.

## How to recognise it

The files are called `IUC_F` and two more characters in the first game and `GBG_F` and two more in the second, with the ending `.DAT`. There is no signature, but the bytes at offset 8 are 40 01 C8 00 (320 and 200).

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/guilty.rs`

## Samples

- [Demo of Guilty](https://archive.org/details/GUILTY_zip): `GUILTY.zip` holds `GBG_F00.DAT` and `GBG_F02.DAT`

## Original software

- [Guilty, demo](https://archive.org/details/GUILTY_zip), 1995, for DOS
- [Guilty, demo](https://archive.org/details/Guilty_demo), 1995, for DOS; another copy
- [Guilty](https://archive.org/details/GuiltyUSAEnFrDeEsIt), 1995, for DOS; image of the CD in five languages
- [Innocent Until Caught](https://archive.org/details/001768-InnocentUntilCaught), for DOS; images of the floppy disks
- [Innocent Until Caught](https://archive.org/details/003174-InnocentUntilCaught), for DOS; images of the floppy disks

None of them was opened for this page.

## Related formats

- [PCX](../p/pcx.md)

## Technical specification

Numbers have 2 bytes, low byte first, if nothing else is said. The file has one or more parts, one after the other. Each part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | size of the part without the first 6 bytes |
| 4 | 2 | number of frames, with the first one |
| 6 | 2 | size of the first frame with the 4 bytes that follow |
| 8 | 2 | width, 320 |
| 10 | 2 | height, 200 |
| 12 | | first frame, then the others |

**First frame:** a byte from 0xC0 on means that the next byte is repeated (byte − 0xC0) times. Any other byte is one pixel. Runs can go on into the next row. After the 64,000 pixels come the byte 0x0C and the palette of 256 colours, red, green, blue up to 255.

**Other frames:** size of the data that follows, then two bytes S and L that mark skips in this frame. After them, until all pixels are done:

| Byte | Meaning |
|---|---|
| S | the next byte is the number of pixels that stay as they were. If it is 0, one pixel gets the colour S |
| L | the same with a number of 2 bytes. If it is 0, one pixel gets the colour L |
| other | one pixel with this colour |

The reader shows 12 frames in a second.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Innocent_Until_Caught>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
