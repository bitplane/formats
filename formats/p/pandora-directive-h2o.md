---
id: pandora-directive-h2o
name: "H2O film (The Pandora Directive)"
also_known_as: []
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["DOS"]
developers: ["Access Software"]
first_released: "<=1996"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension"]
---

# H2O film (The Pandora Directive)

Films with 256 colours and up to 640 × 480 pixels from the adventure game The Pandora Directive. They lie without names in the game's archives with the ending `.ap`.

## How to recognise it

The file starts with the letters `H2O` and the byte 1.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures. The film has to be taken out of the archive first |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/h2o.rs`

## Samples

- [The Pandora Directive](https://archive.org/details/Tex_Murphy_4_-_The_Pandora_Directive_-_Access_Eng): the archives with the ending `.ap`, such as `DATA01/C10.AP` on the first CD. The films lie inside, without names

## Original software

- [The Pandora Directive](https://archive.org/details/Tex_Murphy_4_-_The_Pandora_Directive_-_Access_Eng) (Access Software, DOS): six CDs, English
- [The Pandora Directive](https://archive.org/details/TexMurphyThePandoraDirectiveUSA) (Access Software, 1996, DOS), American
- [The Pandora Directive, sneak preview](https://archive.org/details/ThePandoraDirectiveSneakPreviewCopy) (1996)

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `H2O` and 1 |
| 4 | 4 | width |
| 8 | 4 | height |
| 12 | 4 | number of frames |
| 16 | 48 | unknown |
| 64 | | frames |

**Frame:** size without these 4 bytes (3), flags (1), then the parts that the flags name, in this order:

| Flag | Part |
|---|---|
| 0x80 | 16 (4), width (4), height (4), 8 unknown bytes. From here on the picture has this size |
| 0x40 | code table: size without this number (4), then the table |
| 0x01 | palette: size without this number (4), number of pieces (2), then the pieces |
| 0x02 | picture: size without this number (4), then the packed data |

The picture is shown in the middle of a screen of 640 × 480 pixels.

**Piece of the palette:** a step (1), number of colours (1, 0 means 256), the colours (red, green, blue from 0 to 63). The step is added to the first colour of the piece before, or to 0 for the first piece. The reader doesn't add the number of colours of the piece before.

**Code table (Huffman):** shortest length (1), longest length (1). Then for each length the number of its codes (2) and for each code a value of 2 bytes. The codes are given out in this order: the first one is 0, each further one is 1 more, and with each new length the next number is doubled. The table stays in use until a new one comes.

**Packed data:** codes, read from numbers of 4 bytes, highest bit first. Each code gives its value as two bytes, low byte first. This goes on to the end of the data. The bytes are the orders for squares of 4 × 4 pixels, row by row from the top left. An order is a number of 2 bytes; its upper 4 bits are the kind:

| Kind | Meaning |
|---|---|
| 0–3 | the lower byte is a colour, the upper byte n a length. Below 59 it means n + 1 squares, from 59 to 63 it means 128, 256, 512, 1,024 or 2,048. The squares are filled with the colour. If the colour is 0, they stay as they were |
| 4 | the lower 12 bits + 1 are the number of squares. For each: pattern (2), colour for 0 (1), colour for 1 (1) |
| 5 | the lower 12 bits + 1 are the number of squares. For each: pattern (2), then a colour for each bit that is 1. Pixels with 0 stay as they were. If the number of colours is odd, a filler byte follows |

The lowest bit of a pattern belongs to the top left pixel, then row by row.

The reader shows 12 frames in a second.

## Open questions and notes

- The maker's own reader wasn't seen, so it is open if the step in the palette really counts from the start of the piece before.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Pandora_Directive>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
