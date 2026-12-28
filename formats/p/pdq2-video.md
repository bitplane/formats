---
id: pdq2-video
name: "PDQ2 (The Incredible Hulk: The Pantheon Saga)"
also_known_as: ["PDQ2"]
kinds: ["video"]
extensions: []
mime_types: []
platforms: ["DOS", "Sega Saturn"]
developers: ["Attention to Detail"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "extension", "reverse engineering"]
---

# PDQ2 (The Incredible Hulk: The Pantheon Saga)

The packing of the films in one game about the Hulk. A picture is made of squares of 4 × 4 pixels that are either stored or copied from another place in the picture. The DOS version has 256 colours, the Saturn version 16 bits for a pixel.

## How to recognise it

The packing has the four letters `PDQ2`. The file around it isn't described.

## Versions and variants

| Kind | Where |
| --- | --- |
| 0 | DOS |
| 1 | DOS, packed once more with an LZ packing that isn't described |
| 0x80 | Saturn |

## What opens it

None known.

## Documentation

- MultimediaWiki, [PDQ2](https://wiki.multimedia.cx/index.php?title=PDQ2): description

## Samples

None recorded yet.

## Original software

- The Incredible Hulk: The Pantheon Saga, for DOS and Saturn. The Internet Archive has the [DOS version](https://archive.org/details/msdos_Incredible_Hulk_The_-_The_Pantheon_Saga_1997) (1997) and an [early version](https://archive.org/details/TheIncredibleHulkThePantheonSagaNov41996prototype) of 4 November 1996 by its title. Neither was opened for this page

## Related formats

None known.

## Technical specification

Numbers have the low byte first in the DOS version and the high byte first on the Saturn.

**Picture:**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | kind: 0, 1 or 0x80 |
| 1 | 2 | 0: clear the picture first |
| 3 | 2 | size of the commands |
| 5 | 2 | size of the movements |
| 7 | 2 | size of a part that isn't known |
| 9 | | commands, unknown part, movements, colours, one after the other |

The commands go on until all squares are done:

| Command | Meaning |
| --- | --- |
| 0x85 | copy a square, movement as two signed numbers of 2 bytes |
| 0x86 | not allowed |
| 0x87 | the next command tells by its highest bit whether a run of squares or of squares left out follows, and the number minus one |
| 0x88 | copy a square, movement of two bytes: x without a sign, y with a sign |
| 0x89 | stored square: 16 pixels from the colours |
| 0x8A | copy a square, movement of two bytes: x from −256 to −1, y from −128 to 127 |
| others | copy a square. The upper half byte is x and the lower half is y, both with a sign: 0xC4 is (−4, 4) or (4, −4), see below |

A command for a square can also stand for several squares. How the number is given isn't described, apart from 0x87.

## Open questions and notes

- For 0xC4 the description gives the movement (4, −4). With the upper half as x and signed half bytes it would be (−4, 4). So either y is in the upper half, or the example is a slip.
- It isn't stated whether copies come from this picture or the last one, or the order of the 16 pixels.
- This rests on one description. No reader was found in na_game_tool, FFmpeg, ScummVM, dexvert or PNGCrushCS, nor in other repositories or with a web search.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Incredible_Hulk:_The_Pantheon_Saga>
- [PDQ2](https://wiki.multimedia.cx/index.php?title=PDQ2)
- Developer of the game: the same article of Wikipedia
