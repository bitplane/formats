---
id: arc-developments-huf
name: "HUF film (Arc Developments)"
also_known_as: ["Johnny Bazookatone film"]
kinds: ["animation"]
extensions: ["huf"]
mime_types: []
platforms: ["DOS"]
developers: ["Arc Developments"]
first_released: "<=1996"
date_basis: "sourced limit: the year of Johnny Bazookatone"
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

# HUF film (Arc Developments)

Films with 128 colours from Johnny Bazookatone (1996). Frames are first packed with run lengths, and the result with one Huffman tree for the whole file.

## How to recognise it

The file starts with the 8 letters `[AVF-95]`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV Game Tool](https://nihav.org/game_tool.html) | turns the film into an AVI or a series of pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2), file `src/input/decoders/arc_huf.rs`

## Samples

None recorded yet.

## Original software

- [Johnny Bazookatone](https://archive.org/details/msdos_Johnny_Bazookatone_1996), 1996, a disc image, for DOS

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | `[AVF-95]` |
| 0x08 | 2 | width, up to 320 |
| 0x0A | 2 | height, up to 240 |
| 0x0C | 4 | number of frames |
| 0x10 | 9 | unknown |
| 0x19 | 256 | how often each byte occurs, one byte each. The Huffman tree is made from it |
| 0x119 | 132,300 | the first 6 seconds of sound |

The sound has 22050 samples in a second, 8 bits without sign, one channel. The film has 15 frames in a second.

**Frame:**

1. size of the whole frame with these 4 bytes (4 bytes)
2. kind: 0 = whole frame, 1 = changes (1 byte)
3. 128 colours, red, green, blue up to 63 (384 bytes)
4. packed data: size − 1859 bytes
5. 1470 bytes of sound, which are played after the sound that is already there

**Huffman tree.** The leaves 0 to 255 have the weights from the header, leaf 256 is the end and has the weight 1. Leaves with weight 0 don't take part. Again and again the two nodes with the smallest weights are joined into a new node, which gets the next number from 257 on. If weights are the same, the node with the lower number counts as smaller. The smallest one is reached with bit 0, the second smallest with bit 1. The last node made is the root. Bits are read from the highest bit of a byte down. The reader's remark says that the end code is often missing at the end of the data.

**Whole frame** after unpacking. A byte below 0x80 is a pixel. For a byte from 0x80 on, the next byte is a number n: n pixels get the colour byte − 0x80. If n is 0, the frame ends.

**Changes** after unpacking. First the number of steps (2 bytes). For each step:

| Byte | Meaning |
|---|---|
| 0 | the next 2 bytes say how many pixels are skipped |
| 1–0x7F | the next byte says how many pixels are skipped, then byte plain pixels follow |
| 0x80–0xFF | the next byte says how many pixels are skipped, then 256 − byte pixels get the colour that follows |

## Open questions and notes

- This rests on one reader. No search for a second one was made.
- The letters AVF in the signature have nothing to do with the [AVF films](../h/her-interactive-avf.md) of Her Interactive.

## Sources

- Date: <https://en.wikipedia.org/wiki/Johnny_Bazookatone>
- [NihAV Game Tool 0.6.0, source archive](https://nihav.org/na_game_tool-0.6.0.tar.bz2)
