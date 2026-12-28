---
id: sesame-street-str
name: "STR video (Sesame Street game)"
also_known_as: ["ssstr"]
kinds: ["animation"]
extensions: ["str"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "platform", "samples", "original software"]
---

# STR video (Sesame Street game)

Films of a learning game with the characters of Sesame Street. The pictures aren't packed, only cut into four sets of columns. The ending `.str` is also used by many other formats.

## How to recognise it

The file starts with the letters `STHD` and the number 0x100 (4 bytes, low byte first). `GRPH` stands at offset 24.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/ssstr.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found. The game is not named by the reader. The file lists of twelve items with Sesame Street programs on archive.org were looked at, and none shows a file with the ending `.str`: among them [Numbers](https://archive.org/details/sesame_street_numbers_1995), [Let's Make a Word!](https://archive.org/details/kinder1), [Get Set to Learn!](https://archive.org/details/GETSET), [Letters](https://archive.org/details/ssletters1998), [Elmo's Preschool](https://archive.org/details/elmopreschool1996), [Elmo Through the Looking-Glass](https://archive.org/details/ELMOGLASS), [The Three Grouchketeers](https://archive.org/details/3grouchketeers) and [Elmo in Grouchland](https://archive.org/details/sesame-street-elmo-grouchland).

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `STHD` |
| 4 | 4 | 0x100, probably the version |
| 8 | 4 | unknown |
| 12 | 4 | 0 |
| 16 | 4 | samples in a second, 22,050 |
| 20 | 2 | bits of a sample, 8 |
| 22 | 2 | unknown |

From 24 on, blocks follow. Each has a name (4 letters), the size of its data without these 8 bytes (4 bytes) and the data. The data start with a second name (4 letters). The first block is a palette.

**`GRPH` with `PAL `,** offsets in the data:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PAL ` |
| 4 | 4 | size of the colours in bytes, up to 768 |
| 8 | 12 | unknown |
| 20 | | colours from number 0 on, red, green, blue up to 63 |

**`GRPH` with `PIXX`** is a frame:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PIXX` |
| 4 | 4 | number of pixels, width × height |
| 8 | 16 | unknown |
| 24 | 4 | width, a multiple of 4 up to 172 |
| 28 | 4 | height, a multiple of 4 up to 108 |
| 32 | 6 | unknown |
| 38 | | pixels |

First come the columns 0, 4, 8 and so on of all rows, row by row from the top. Then the columns 1, 5, 9 … of all rows, then 2, 6, 10 … and at last 3, 7, 11 ….

**`SND ` with `SSMP`** is sound:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `SSMP` |
| 4 | 4 | size of the samples |
| 8 | 20 | unknown |
| 28 | | samples, 8 bits without a sign, one channel |

A block can be longer than its content. The rest is skipped, and so are blocks with other names. The tool shows 6 frames in a second on a screen of 172 × 108 pixels, with smaller pictures in the top left corner. It takes the film as silent if the block after the first palette isn't `SND `.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
