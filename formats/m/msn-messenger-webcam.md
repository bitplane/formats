---
id: msn-messenger-webcam
name: "MSN Messenger webcam stream"
also_known_as: ["Mimic", "ML20"]
kinds: ["video"]
extensions: ["cam"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=2005"
date_basis: "sourced limit: the copyright lines of the free decoders begin in 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "mime type"]
---

# MSN Messenger webcam stream

What MSN Messenger sent over the network when someone showed their webcam, saved to a file. The pictures are packed with a method called Mimic, and are 320 x 240 or 160 x 120 pixels.

## How to recognise it

Every picture has a header of 24 bytes. It begins with `18 00`, then width and height, and has `ML20` at offset 12. Some recordings start with the word `connected` and two line ends before the first header.

## Versions and variants

Each picture is either complete or only holds what changed.

## What opens it

| Program | What it does |
|---|---|
| [Libav](https://github.com/libav/libav) | Has a reader for the stream and one for Mimic |
| [GStreamer](https://github.com/timvideos/gst-plugins-bad) | Older versions had the plug-ins `mimdec` and `mimenc`, which use the library libmimic |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [msnwc_tcp.c](https://github.com/libav/libav/blob/c4642788e83b0858bca449f9b6e71ddb015dfa5d/libavformat/msnwc_tcp.c), the reader of the stream in Libav, and [mimic.c](https://github.com/libav/libav/blob/c4642788e83b0858bca449f9b6e71ddb015dfa5d/libavcodec/mimic.c), the decoder of the pictures.
- [gstmimdec.c](https://github.com/timvideos/gst-plugins-bad/blob/3d6b99d0044dbf9c1a7c5d1b89007aa85b196305/ext/mimic/gstmimdec.c), the reader in GStreamer.

## Samples

None recorded yet.

## Original software

MSN Messenger, later Windows Live Messenger. Other chat programs such as aMSN could take part and save the stream.

## Related formats

None recorded yet.

## Technical specification

All numbers are little endian.

**Header of a picture**, 24 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 24, the size of the header |
| 2 | 2 | width |
| 4 | 2 | height |
| 6 | 2 | bit 0 set: a complete picture; some programs don't set it |
| 8 | 4 | size of the data that follow |
| 12 | 4 | `ML20` |
| 16 | 4 | not known |
| 20 | 4 | time in thousandths of a second |

GStreamer takes a header with 1 in its second byte as a pause, without data after it.

**The data** begin with 20 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 256 |
| 2 | 2 | quality, up to 10,000 |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | always the same, meaning not known |
| 12 | 4 | 0: a complete picture |
| 16 | 1 | how many numbers of a block are kept |
| 17 | 3 | always the same, meaning not known |

Then comes one stream of bits. It is kept in units of 4 bytes, little endian, each read from the highest bit down.

There are three layers: brightness in full size, then red difference (Cr) and blue difference (Cb) in half the width and height. Each is cut into blocks of 8 x 8, from left to right. The bottom row of the picture comes first.

In a picture that isn't complete, each block starts with a bit.

| Layer | Bit | Meaning |
|---|---|---|
| brightness | 1 | the same as in the picture before |
| brightness | 0, 0 | a new block |
| brightness | 0, 1 | 4 bits follow: copy the block from that many pictures ago |
| colour | 0 | the same as in the picture before |
| colour | 1 | a new block |

A new block holds the numbers of a discrete cosine transform, as in [JPEG](../j/jpeg.md).

1. The first number has 8 bits and is multiplied by 8.
2. For each other number comes a code from a fixed table with 107 entries. It says how many zeros to skip, from 0 to 15, and how many bits the number has, from 1 to 7. The code `1010` ends the block. The table is in `mimic.c`.
3. The number's bits give a size and a sign. With n bits and the value v, the size is 2^n - 1 - v/2, rounded down before it is taken off, and the number is positive when v is odd.
4. The numbers at the second and third place are multiplied by 16. All others are multiplied by 4q and divided by 1001. Here q is 10,000 less the quality, but at least 2,000 for brightness and 1,000 for colour, and at most 10,000.

The numbers run through the block in zigzag, and the second one is the one below the first, not the one to its right.

## Open questions and notes

- The multipliers above are Libav's, for its own transform. A comment there says that a factor of 4 was put in, compared with the original.
- The ending `.cam` is known only from a list of formats. Whether MSN Messenger itself ever saved such files is not known.

## Sources

- Date: the copyright line of `mimic.c`.
- [msnwc_tcp.c](https://github.com/libav/libav/blob/c4642788e83b0858bca449f9b6e71ddb015dfa5d/libavformat/msnwc_tcp.c)
- [mimic.c](https://github.com/libav/libav/blob/c4642788e83b0858bca449f9b6e71ddb015dfa5d/libavcodec/mimic.c)
- [gstmimdec.c](https://github.com/timvideos/gst-plugins-bad/blob/3d6b99d0044dbf9c1a7c5d1b89007aa85b196305/ext/mimic/gstmimdec.c)
