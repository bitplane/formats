---
id: talisman-animation
name: "Talisman animation"
also_known_as: ["Talisman ANI"]
kinds: ["animation"]
extensions: ["ani"]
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

# Talisman animation

Films with 256 colours and sound. A frame is built from blocks of 2 × 2 pixels that are copied from places near by, turned by a quarter if needed. The bytes are packed with a code in which the last byte chooses the table for the next one. "Talisman" is the name that the reader gives; it doesn't say more about the origin.

## How to recognise it

The file starts with the number 0x1234 and the number 0x14, both with 4 bytes and the low byte first: `34 12 00 00 14 00 00 00`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | converts pictures and sound. Its list of formats says: "Some files are not decoded correctly" |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/talis_ani.rs`: a reader

## Samples

None recorded yet.

## Original software

Not found. Several games on archive.org have "Talisman" in their title, for example [Legend of the Silver Talisman](https://archive.org/details/msdos_Legend_of_the_Silver_Talisman_1996). None of them could be tied to these films.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file is a row of parts, each with its kind (4 bytes), the size of its data (4 bytes) and the data. The first part is the head:

| Offset in the file | Size | Meaning |
|---|---|---|
| 0 | 4 | 0x1234 |
| 4 | 4 | 0x14 |
| 8 | 4 | width, up to 640 |
| 12 | 4 | height, up to 480 |
| 16 | 4 | probably always 0 |
| 20 | 4 | probably always 300,000 |
| 24 | 4 | number of frames |

| Kind | Data |
|---|---|
| 0x4321 | start of a group, 16 bytes: offset of the next group, 0, size of a buffer, number of frames. A group brings its own tables and starts with a whole frame |
| 0x1111 | tables for the packing |
| 0x5544 | palette, 768 bytes, red, green, blue up to 255 |
| 0x2001 | whole frame |
| 0x2110 | frame with changes |
| 0x2332, 0x2553 | frame that repeats the last one; the data are skipped |
| 0x3456 | sound, packed in the same way as the frames. 8 bits without a sign, one channel, 22,050 samples in a second |
| 0xABCD | skipped |

The tool shows 25 frames in a second.

**Tables** (0x1111). For each byte value from 0 to 255 there is an entry that says how the byte **after** this value is coded:

| First byte | Then |
|---|---|
| 0x00–0x07 | number of the code, then a count (1 byte) and so many byte values, the most frequent ones first |
| 0x80–0x87 | number of the code + 0x80, then a smaller byte value (1 byte), whose list is used here too |
| 0xFF | nothing: the value doesn't occur |

**Packed data:** unpacked size (4 bytes), the first byte as it is, then bits. The bits are read from numbers of 2 bytes, low byte first, from the highest bit down. For each further byte:

1. take the code and the list of the last byte
2. count the 0 bits up to the next 1. This is the group. In the last group the 1 is left out
3. read as many bits as the code has for this group. Their value + the sizes of all groups before gives a place in the list, counted from 0. A group with b bits has the size 2^b

| Code | Bits of the groups |
|---|---|
| 0 | 3 4 4 5 6 7 |
| 1 | 4 4 5 5 5 5 5 6 |
| 2 | 3 3 5 5 5 5 5 5 6 |
| 3 | 3 3 3 3 5 5 5 5 5 6 |
| 4 | 0 3 3 4 5 5 5 5 5 5 6 |
| 5 | 2 4 4 5 5 5 5 5 6 |
| 6 | 1 4 4 5 5 5 5 5 6 |
| 7 | 1 3 4 5 5 5 5 5 5 6 |

**Frame,** after unpacking: size of the steps (4 bytes), the steps, then the colours. A whole frame starts with colour 0 everywhere, a frame with changes with the last picture. The blocks of 2 × 2 pixels go from left to right and from top to bottom, one step for each:

| Step | Meaning |
|---|---|
| 0x00–0xF6 | copy; the step itself is the move |
| 0xF7–0xFA | copy, with the move in the next byte of the steps. Then one pixel gets the next colour: 0xF7 bottom right, 0xF8 bottom left, 0xF9 top right, 0xFA top left |
| 0xFB | copy with the move in the next byte, turned by a quarter to the left |
| 0xFC | the same, turned by a half |
| 0xFD | the same, turned by a quarter to the right |
| 0xFE | blocks that stay as they were. Their number is the sum of the bytes that follow; after a byte 0xFF another one comes. This block is counted |
| 0xFF | four colours: top left, top right, bottom left, bottom right |

*Move.* The low 4 bits are the way to the right, the high 4 bits the way down, both with a sign (−8 to 7). The block is copied from this place in the **same** picture, which still holds the old frame where nothing new has been drawn. So the step 0 leaves the block as it was. All four pixels are read before they are written.

## Open questions and notes

- The tool's own remark means that something in this description can be missing.
- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
