---
id: ax-101-film
name: "A/X-101 film"
also_known_as: []
kinds: ["animation"]
extensions: ["bin"]
mime_types: []
platforms: ["Sega CD"]
developers: ["Genki"]
first_released: "1994"
date_basis: "sourced: the game came out in 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# A/X-101 film

Films from the Sega CD shooting game A/X-101 (1994). Each frame has 240 × 128 pixels and is stored whole, as 8 × 8 tiles with 16 colours.

## How to recognise it

There is no signature and no header.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ax101.rs`

## Samples

None recorded yet.

## Original software

- [A/X-101](https://archive.org/download/noaen-redump-sega-mega-cd-sega-cd/A-X-101%20%28USA%29%20%28RE%29.7z), 1994, Sega CD, American disc, in a [collection of discs](https://archive.org/details/noaen-redump-sega-mega-cd-sega-cd) that asks for a free account
- [AX-101](https://archive.org/download/noaen-redump-sega-mega-cd-sega-cd/AX-101%20%28Japan%29.7z), Japanese disc, in the same collection
- [A/X-101](https://archive.org/download/SEGA_CD_VELHO_BX/A-X-101%20%28USA%29%20%28RE%29.chd), American disc as a CHD file, in [another collection](https://archive.org/details/SEGA_CD_VELHO_BX)

## Related formats

None known.

## Technical specification

Numbers have the high byte first. The file is a row of frames:

| Offset | Size | Meaning |
|---|---|---|
| 0x0000 | 15,360 | 480 tiles, 30 in a row |
| 0x3C00 | 32 | palette: 16 colours of 2 bytes. The lowest 4 bits are red, the next green, the next blue |
| 0x3C20 | 2 | not 0 if sound follows |
| 0x3C22 | 2 | size of the sound, only if the number before isn't 0 |
| 0x3C24 | | the sound |

There are files without sound. In them the frames end after the palette. Nothing in the file tells which kind it is.

**Tile:** 32 bytes, 8 rows of 4 bytes, two pixels in a byte, the left one in the upper half.

**Sound:** one channel, 16,000 samples in a second. If the highest bit of a sample is set, the other 7 bits are a positive value, otherwise a negative one. The tool shows 16.25 frames in a second. It says itself that its handling of the sound is far from perfect.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: [Wikipedia, "A/X-101"](https://en.wikipedia.org/wiki/A/X-101)
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
