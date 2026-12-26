---
id: might-and-magic-2-amiga-graphics
name: "Might and Magic II pictures for the Amiga (.32, .anm)"
also_known_as: []
kinds: ["animation", "game graphics, sprite or bitmap font"]
extensions: ["32", "anm"]
mime_types: []
platforms: ["Amiga"]
developers: ["New World Computing"]
first_released: "<=1990"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Might_and_Magic_II:_Gates_to_Another_World)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["samples", "second reader", "specification"]
---

# Might and Magic II pictures for the Amiga (.32, .anm)

The pictures of the Amiga version of the role-playing game Might and Magic II. `.32` files hold walls, outdoor scenes and parts of the screen. `.anm` files hold the moving monsters.

## How to recognise it

- An `.anm` file starts with the bytes 00 00 `TV`. Its name is the picture number of the monster.
- A `.32` file has no signature. Two files with this ending, `globe.32` and `disk.32`, aren't pictures but hidden texts.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [MM2](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/tools/decode_anm.py) (Python) | a study of the game with a script for the monsters. The repository has a `CLAUDE.md`, and many of its commits are marked as written with Claude, an AI tool |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MM2: [loading of the pictures](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/06-gfx-loading.md), [the `.anm` files](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/07-anm-tv-format.md) and [a list of all layouts](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/55-graphics-formats-reference.md)

## Samples

None recorded yet.

## Original software

- Might and Magic II: Gates to Another World for the Amiga

## Related formats

- [Might and Magic II pictures (.16, .4)](../m/might-and-magic-2-graphics.md): the pictures of the DOS version

## Technical specification

Numbers have the high byte first.

**Block of pictures.** A `.32` file is one such block.

| Part | Size | Meaning |
|---|---|---|
| number | 2 | how many pictures |
| kind | 2 | 0 for single strips and sheets of the screen, 3 for sets. There are always 5 planes |
| table | 6 for each picture | width, height, flags (2 bytes each) |
| palette | 64 | 32 colours of 2 bytes, 4 bits each for red, green and blue: 0x0RGB. Colour 0 is transparent |
| pixels | the rest | the packed pictures, one after another |

**Packing.** The packer works with half bytes. If the high half of a byte is 0 or 15, this value is repeated: the low half plus 1 says how often. Any other byte stands for its two halves, the high one first.

**Pixels.** An unpacked picture has 5 planes, one after another, with the lowest bit of the colour number in the first one. In each plane the rows are filled up to a multiple of 2 bytes. The highest bit of a byte is the left pixel.

**Monsters (`.anm`)**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 00 00 `TV` |
| 4 | 44 | 11 entries of 4 bytes: x, y, width and height of a patch. Four bytes FF mean unused |
| 48 | 3 | not known. The second byte seems to be linked to the number of sequences |
| 51 | varies | sequences: pairs of picture number and delay in about 1/60 second. A byte FF ends each sequence, and one more FF can end the list |
| after it | | the block of pictures |

Picture 0 shows the whole monster. Each later picture is a patch: the player starts from picture 0, clears the rectangle of the patch and draws the patch there. The first entry of the table belongs to picture 1.

## Open questions and notes

- All of this comes from one project. A search of GitHub found no second reader, and ScummVM reads the DOS version only.
- Still to find: meaning of three bytes in the head of `.anm`
- Still to find: meaning of the flags of a picture

## Sources

- [Wikipedia: Might and Magic II](https://en.wikipedia.org/wiki/Might_and_Magic_II:_Gates_to_Another_World): year of the game
- [loading of the pictures](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/06-gfx-loading.md)
- [the `.anm` files](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/07-anm-tv-format.md)
- [a list of all layouts](https://github.com/Vairn/MM2/blob/e67409c4cd8a34858e2b25e6b41600092c238c0f/EXTRACTED/docs/55-graphics-formats-reference.md)
