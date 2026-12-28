---
id: ssf2t-fmv
name: "Super Street Fighter II Turbo FMV"
also_known_as: ["AFMV", "Machine Hunter FMV", "Eurocom FMV"]
kinds: ["animation"]
extensions: ["fmv"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Eurocom"]
first_released: "<=1995"
date_basis: "sourced limit: the year of the DOS game"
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

# Super Street Fighter II Turbo FMV

The film format of the DOS version of Super Street Fighter II Turbo, used for its intro. The picture has 320 × 200 pixels and one palette of 256 colours. There is no sound in it.

## How to recognise it

The files are packed with the general packer of Rob Northen, so they start with `RNC`. The unpacked data starts with `AFMV`. The films of Machine Hunter start with `AFMV` directly.

## Versions and variants

- **Super Street Fighter II Turbo:** 320 × 200, packed as a whole, with steps of one byte
- **Machine Hunter:** 320 × 240, not packed as a whole, with groups of four counts and a size in front of each frame

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the films of Machine Hunter into AVI or single pictures |

This comes from the tool's own source. No files have been opened to test it. For the films of Super Street Fighter II Turbo no program is known, but ModdingWiki has the source code of a reader in C#.

## Documentation

- [ModdingWiki, Super Street Fighter II TURBO Movie Format](https://moddingwiki.shikadi.net/wiki/Super_Street_Fighter_II_TURBO_Movie_Format): a reader
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/mh_fmv.rs`: the films of Machine Hunter
- MultimediaWiki, [Eurocom FMV](https://wiki.multimedia.cx/index.php/Eurocom_FMV): a description of the films of Machine Hunter

## Samples

- [Super Street Fighter II Turbo, floppy version](https://archive.org/details/SuperStreetFighterIITurbo): `EURO6.FMV` and `GAMETEK.FMV` in the folder `SSF2T/INTRO`

## Original software

- [Super Street Fighter II Turbo, floppy version](https://archive.org/details/SuperStreetFighterIITurbo) (GameTek, 1995, DOS)
- [Super Street Fighter II Turbo, CD version](https://archive.org/details/SuperStreetFighterIITurbo_201811) (1995, DOS)
- [Machine Hunter, demo](https://archive.org/details/machinst) (Eurocom, 1997, Windows)
- [Machine Hunter](https://archive.org/details/MACHINEHUNTER) (1997, Windows): the Italian CD

None of them was opened for this page.

## Related formats

[Pushover graphics](../p/pushover-graphics.md) and other games of the time use the same general packer.

## Technical specification

### Super Street Fighter II Turbo

The unpacked file, numbers with the low byte first:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `AFMV` |
| 4 | 2 | number of frames |
| 6 | 1 | colour that fills the screen before the first frame |
| 7 | 768 | 256 colours: red, green, blue, 0 to 63 |
| 775 | 1 | not known |
| 776 | | frames |

Each frame changes the picture before it. It is a list of steps that go through the screen from the top left, row after row, one byte for each pixel. The top two bits of a step say what to do, and the other six bits are a count N:

| Top bits | Meaning |
|---|---|
| 00 | leave N × 4 pixels as they are |
| 01 | one byte follows. Put it into N × 4 pixels |
| 10 | N × 4 pixels follow |
| 11 | end of the frame |

There is no time for a frame in the file.

### Machine Hunter

The header is the same, with frames from 776 on, but the colours go from 0 to 255. Each frame:

| Size | Meaning |
|---|---|
| 4 | size of the frame without these 4 bytes and the next 4 |
| 4 | number of groups |
| | groups |

A group starts with four bytes a, b, c and d, each counting 4 pixels. Leave a × 4 pixels as they are, take b × 4 new pixels, leave c × 4, take d × 4 new ones. The new pixels follow the four bytes directly, first those for b, then those for d. The place runs over the ends of rows, and the frame can end as soon as the picture is full.

## Open questions and notes

- The part about Super Street Fighter II Turbo rests on the code in the wiki alone. A search of public code found no second reader. The part about Machine Hunter rests on NihAV Game Tool and on MultimediaWiki, which agree. The wiki gives Eurocom Developments as the maker.
- NihAV Game Tool plays Machine Hunter with 15 frames in a second. The file doesn't say.

## Sources

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
- [ModdingWiki, Super Street Fighter II TURBO Movie Format](https://moddingwiki.shikadi.net/wiki/Super_Street_Fighter_II_TURBO_Movie_Format)
- [Super Street Fighter II Turbo, CD version, on archive.org](https://archive.org/details/SuperStreetFighterIITurbo_201811): year
