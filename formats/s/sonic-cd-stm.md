---
id: sonic-cd-stm
name: "STM video (Sonic CD)"
also_known_as: ["Sonic CD video", "KODA"]
kinds: ["animation"]
extensions: ["stm"]
mime_types: []
platforms: ["Sega CD"]
developers: ["Sega"]
first_released: "<=1993"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# STM video (Sonic CD)

Opening and closing films of Sonic CD (1993) for the Sega CD. The pictures aren't packed: they are tiles of 8 × 8 pixels with 16 colours, as the console draws them.

## How to recognise it

There is no signature. After the first 32,768 bytes of sound a picture block starts with two letters such as `NO`, or straight with a palette.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts it, but not the closing titles |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/koda.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Sonic CD](https://archive.org/details/sonic_cd_-_sega_cd_mk-4407_redump), Sega CD, version for the USA, disc image
- [Sonic CD, other versions](https://archive.org/details/sega_mega-cd_sega-cd), Europe, a second one for the USA and trial builds of 1993, in a big collection

## Related formats

None known.

## Technical specification

Numbers have the high byte first. The file has no header. It repeats two blocks up to the end:

1. 0x8000 bytes of sound
2. 0x1D800 bytes with eight pictures

**Sound:** 16,384 samples in a second for each of two channels, left and right in turn. If the highest bit is set, the other 7 bits are a positive value, otherwise a negative one. An eighth of the block belongs to each picture.

**Picture block.** If its first two bytes are above 0x1000 as a number, they are a mark of two letters, and the pictures start 16 bytes later. Otherwise they start at once and have the size of the block before, at first 32 × 14 tiles.

| Mark | Pictures |
|---|---|
| `08` | 32 × 14 tiles |
| `15` | 15 × 10 tiles |
| `NO` | 32 × 14 tiles |
| `RS`, `SR` | closing titles, not known |

Each picture has 16 colours of 2 bytes, then its tiles from left to right and from top to bottom. In a colour the lowest 4 bits are red, the next green, the next blue. A tile has 32 bytes: 8 rows of 4 bytes, two pixels in a byte, the left one in the upper half. The pictures follow without gaps; what is left of the block isn't used.

The tool shows 7.5 pictures in a second on a screen of 32 × 14 tiles, with small pictures in the top left corner.

## Open questions and notes

- 2048 samples of each channel for a picture would be 8 pictures in a second, not 7.5. The source doesn't explain the difference.
- This rests on one reader. No search for a second one was made.
- The films of other games of the console are similar, see [Sega CD film of Data East games](../d/data-east-sega-cd-film.md).

## Sources

- Date: <https://en.wikipedia.org/wiki/Sonic_CD>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
