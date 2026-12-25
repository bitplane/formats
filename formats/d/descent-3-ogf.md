---
id: descent-3-ogf
name: "Descent 3 texture (OGF)"
also_known_as: ["Outrage Graphics File", "OAF"]
kinds: ["texture", "animation"]
extensions: ["ogf", "oaf"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["Outrage Entertainment"]
first_released: "<=1999"
date_basis: "sourced limit: the change notes in the [game's source](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/bitmap/bitmain.cpp) end in 1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "the 8-bit kind"]
---

# Descent 3 texture (OGF)

The pictures of the game Descent 3. The head is taken from the Targa format, with the name of the picture and the number of its smaller copies put in. The dots have 16 bits and are packed as runs. Moving textures are kept in OAF files, which are a row of OGF pictures.

## How to recognise it

An OGF file begins with two zero bytes and a byte that says the kind, from 121 to 127.

An OAF file begins with 127 and a byte 1. In an older kind the first byte is the number of pictures.

## Versions and variants

| Byte 2 | Kind |
|---|---|
| 121 | dots with four bits each for opacity, red, green and blue |
| 122 | dots with one bit for opacity and five each for red, green and blue |
| 123 | dots with five, six and five bits for red, green and blue; smaller copies; name as a text that ends with 0 |
| 124 | the same, but the name fills 35 bytes |
| 125 | 8 bits; the game no longer reads its dots |
| 126 | Targa dots under an Outrage head |
| 127 | as 124, without smaller copies |

The game writes 121 and 122 only.

## What opens it

| Program | What it does |
|---|---|
| [Descent 3](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/bitmap/tga.cpp) (C++) | the game's own code |
| [HogUtils](https://github.com/Lgt2x/HogUtils/blob/7ef23bcc09519f755e32efbf9fa6c9ae6d2394f7/ogfextract.py) (Python) | saves kinds 121 and 122 as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tga.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/bitmap/tga.cpp): the reader of the game
- [bitmain.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/bitmap/bitmain.cpp): the writer
- [vclip.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/Descent3/vclip.cpp): moving textures

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TGA](../t/tga.md): the format whose head was borrowed. The game reads normal Targa files with the same code.
- [Descent 3 polygon model (OOF)](../d/descent-3-oof.md), [Descent 3 room](../d/descent-3-room.md): models and rooms that use the textures.
- [PIG and POG textures (Descent)](../d/descent-pig.md): the textures of the first two games.

## Technical specification

Numbers are stored low byte first.

| Size | Meaning |
|---|---|
| 1 | length of a comment, 0 |
| 1 | 0 |
| 1 | kind, 121 to 127 |
| ... | name of the picture, ended by a zero byte; in kinds 124 to 127 always 35 bytes |
| 1 | number of sizes; only in kinds 121 to 124 |
| 9 | not used |
| 2 | width |
| 2 | height |
| 1 | 32, or 24 |
| 1 | 40; the low four bits must be 0 or 8 |

The value 32 is only kept from Targa. The dots have 16 bits.

**Dots.** Each size of the picture is packed by itself, the largest first. The next size has half the width and half the height. A byte is read. With 0, one 16-bit dot follows. With 2 to 250, one 16-bit dot follows that is repeated so many times. Other values are not allowed. A run may go on into the next line, but not into the next size. The first dot is the one at the top left.

The game writes 1 or as many sizes as it takes to halve the width down to 1. If a file has fewer, the game makes the last ones itself.

Kind 122 has the opacity in the top bit, then red, green and blue. Kind 121 has the opacity in the top four bits, then red, green and blue. In kinds 123, 124 and 127 red has the top five bits, green six and blue five, and the value 07E0 (hexadecimal), pure green, means see-through.

**OAF:** the byte 127, the version 1, the number of pictures (one byte) and the time for each picture as a float. Then that many complete OGF pictures follow. In the older kind the number of pictures comes first, followed by two floats, a 32-bit number and a float. The game reads the time, but then uses a fixed one.

## Open questions and notes

- A comment in the game's source calls the written files "compressed OGF", which is the name of kind 127; the code writes 121 or 122.
- HogUtils halves the height without a lower limit; how the game stores a picture that is wider than high was not tested.

## Sources

- [tga.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/bitmap/tga.cpp)
- [bitmain.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/bitmap/bitmain.cpp)
- [bitmap.h](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/lib/bitmap.h)
- [vclip.cpp](https://github.com/DescentDevelopers/Descent3/blob/f139fddff5cf50868c882b8e3c2f081419a5bfc7/Descent3/vclip.cpp)
- [ogfextract.py](https://github.com/Lgt2x/HogUtils/blob/7ef23bcc09519f755e32efbf9fa6c9ae6d2394f7/ogfextract.py)
