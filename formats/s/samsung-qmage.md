---
id: samsung-qmage
name: "Samsung Qmage (QMG)"
also_known_as: ["Qmage", "QMG", "Quram Qmage", "bootsamsung.qmg"]
kinds: ["raster", "animation"]
extensions: ["qmg"]
mime_types: []
platforms: ["Android", "mobile phones"]
developers: ["Quramsoft"]
first_released: "<=2010"
date_basis: "sourced limit: found in the firmware of phones of 2009 and 2010"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "reverse engineering"]
---

# Samsung Qmage (QMG)

A packed picture format of Samsung phones, made by the Korean firm Quramsoft. There are two families: `QM`, best known from the animations shown when a phone starts and stops, and `QG`, for the pictures of programs and themes. Open decoders exist for `QM`. How a `QG` picture is unpacked isn't known here.

## How to recognise it

`QM` and a byte with the version: 1, or 11 to 15 for animations. Or `QG` and three bytes with the version.

## Versions and variants

| Start | Version |
| --- | --- |
| `QM`, 1 | still pictures of the old kind |
| `QM`, 11 to 15 | animations. 11 and 15 were seen by the decoders below |
| `QG`, then 1, 0 | QG 1.0 |
| `QG`, 1, 1 | QG 1.1 |
| `QG`, 2, 0 | QG 2.0, from Android 10 |

The table gives the first two bytes of the version. Decoders in the phones also look for the signatures `AUQM`, `NQ`, `IM`, `IT`, `IFEG`, `QW` and `PFR`. `IFEG` is an older format of the same maker, in Samsung phones since 2005.

## What opens it

| Program | What it does |
|---|---|
| Patch for FFmpeg by Peter Ross, 2024 | reads `QM`, still and moving, without the transparency. FFmpeg's source didn't have it when this page was checked |
| [qmgd](https://github.com/BroBordd/qmgd) | decoder in C made from that patch, writes PPM pictures |
| [openQMG](https://github.com/minhmc2007/openQMG) | reads and writes animations of version 11 and 15 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

Samsung phones read `QG` and `QM` version 1 with their own version of the library Skia, and animations with a library `libQmageDecoder.so`.

## Documentation

- Peter Ross, [decoder](https://ffmpeg.org/pipermail/ffmpeg-devel/2024-November/336379.html) and [reader for the file](https://ffmpeg.org/pipermail/ffmpeg-devel/2024-November/336380.html), sent to the FFmpeg mailing list
- openQMG, [`qmg-format.md`](https://github.com/minhmc2007/openQMG/blob/df580efce2c236f850f5a3cd5919dc2c85d47062/docs/qmg-format.md)
- qmgd, [`FORMAT.md`](https://github.com/BroBordd/qmgd/blob/4a15886a0bd29b92c62a987d6f6951062ed8b3da/docs/FORMAT.md)
- Project Zero, [MMS Exploit Part 1](https://projectzero.google/2020/07/mms-exploit-part-1-introduction-to-qmage.html) and [Part 2](https://projectzero.google/2020/07/mms-exploit-part-2-effective-fuzzing-qmage.html): history, versions, names of the functions, the head of `QG`

## Samples

- openQMG has [three animations](https://github.com/minhmc2007/openQMG/tree/df580efce2c236f850f5a3cd5919dc2c85d47062/prebuilt)

## Original software

- Theme and program tools for Samsung phones, among them Samsung Theme Designer

## Related formats

- [JPEG](../j/jpeg.md) and [PNG](../p/png.md), which the same library reads

## Technical specification

### QM

Numbers have the low byte first. Pixels have 16 bits: red 5, green 6, blue 5, red in the highest bits. An animation is a chain of pictures, each with its own head.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | `QM` |
| 2 | 1 | version |
| 3 | 1 | 0: no transparency, 3 or 6: a second plane with the transparency |
| 4 | 1 | bits 0 to 4: quality, 0x20: not packed, 0x40: one colour is transparent, 0x80: animation |
| 5 | 1 | lowest 3 bits (version 11) or 4 bits (above): packing. 0x10: own table of differences (above version 11). 0x20: transparency packed twice. 0x40: colours packed twice. 0x80: more exceptions |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 1 | 0x40: nearly without loss |
| 11 | 1 | 0x04: grey, 0x08: colour table, 0x10: colours multiplied by the transparency, 0x20: opaque, 0x40: transparency not packed, 0x80: with stretching lines |

What follows depends on the version:

- Version 11: 4 bytes with the end of the colours, only in an animation or with transparency.
- Above 11: 2 bytes with the end of the colours, a byte with the packing of the transparency in the lowest 4 bits, and a spare byte. The first number counts in units of 4 bytes, except in the second and later pictures of an animation.

In an animation 8 bytes come next: number of pictures (2), number of this picture from 1 (2), a time (2), a byte that is set when the animation runs only once, and a spare byte. One reader takes the time for a delay, the other for pictures in a second. The end of the colours counts from the start of the picture. Without transparency it is also where the next picture starts.

The head is taken to be 24 bytes long in an animation, 16 bytes in a still picture with transparency and 12 bytes in one without.

### First picture of an animation

After the head are two numbers of 4 bytes, the places of the second and third stream, counted from the start of the picture. The first stream starts at 32. The first two are read as bits, highest bit first. The third has numbers of 2 bytes.

If the picture has its own table, the third stream starts with it: 512 bytes with signs, then 512 numbers of 2 bytes. Where the sign is 0 the number is negated. The first entry isn't used by the packing, so that entry 0 in the text below is the second one. Without it, one of two fixed tables with 256 entries is used, one for version 11 and one for the later versions. They are in the source of the decoders.

The picture is made of squares of 4 × 4 pixels, row by row. For each, 2 bits come from the first stream:

- 0, 1, 2: the pixels are told from the one to the left, above, or above and to the left. A number of 16 bits from the third stream tells for each pixel, from the lowest bit on, whether it is the same (1). Else 3 bits n come from the second stream. If n is 7, the pixel is the next number of the third stream. Otherwise n + 1 bits i come from the first stream, and entry i + 2^(n+1) − 2 of the table is added to the neighbour, as a plain number of 16 bits.
- 3: every row is filled with the pixel to its left.

A neighbour outside of the picture counts as 0. Squares at the right and lower edge have only the pixels inside the picture.

### Later pictures of an animation

Here only one number of 4 bytes is used, the place of the stream with the numbers of 2 bytes. The bits start at 32. The picture is made of squares of 16 × 16 pixels:

- Bit 0: sixteen squares of 4 × 4, each with 2 bits as above.
- Bits 1, 1: the square is the same as in the last picture.
- Bits 1, 0: if the next bit is 0, a movement follows: 8 bits minus 127 for x and 7 bits minus 63 for y, and a bit that, if set, tells to copy the whole square from there. Otherwise sixteen squares of 4 × 4 follow, each with 3 bits: 0 to 3 as above, 4 differences to the same place in the last picture, 5 the same as in the last picture, 6 differences to the moved place, 7 copied from the moved place.

In these squares each pixel has its own bit in the same stream: 1 for the same, 0 for 3 bits n and so on as above.

If the quality isn't 0, one more bit follows the kind of each 4 × 4 square. The decoder doesn't know what to do when it is 0.

A square of 16 × 16 that isn't wholly inside the picture starts with a bit 0. Its whole 4 × 4 squares are packed as above, and the pixels of the others are plain numbers of 2 bytes.

### Still pictures (packing 1)

If the colours are packed only once, the data after the head is:

| Size | Meaning |
| --- | --- |
| 4 | number of entries n in the table |
| 4 | size of the first stream |
| 4 | size of the second stream |
| 4 | not used by the decoder |
| n × 4 | table, each entry two pixels |
| | first stream: numbers |
| | second stream: lengths |
| | third stream: pixels |

A number is a byte. As long as a byte is 255, the next one is added to it. A number of 0 in the first stream means that two pixels come from the third stream. Any other number, less one, is an entry of the table, which is repeated as often as the next number of the second stream says, plus one.

If the colours are packed twice, the data above comes out of a second packing: size when unpacked (4), size of the first stream (4), size of the second stream (4), then a stream of bits, one of bytes and one of numbers of 2 bytes. It works on 16 bytes at a time and copies numbers of 2 bytes from earlier places, or combines them with a value of a fixed table of 256 entries by exclusive or.

### QG

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | `QG` |
| 2 | 3 | version, for example 1, 1, 1 |
| 5 | 1 | flags |
| 6 | 1 | quality, up to 100 |
| 7 | 2 | width, low byte first |
| 9 | 2 | height, low byte first |
| 11 | 1 | more, 0 in the example |

That is the whole basic head in the description, taken from one file. How the flags are used isn't told. What the description tells:

- The pixels can have a colour table.
- In version 2.0 the last byte of the head is a check: the four bytes of the length of the file, combined with exclusive or.
- There are several packings for pictures of 16 and 32 bits, with and without transparency, for grey pictures and for colour numbers. Some use run lengths or zlib, the largest are the maker's own. Version 2.0 also contains the code of WebP.

## Open questions and notes

- A file with version 1.2 is treated like 2.0, but without the check of the last byte. Such files aren't known outside of tests.
- How the plane with the transparency is packed isn't described: none of the decoders reads it. Packings other than 0 and 1 aren't known either.
- qmgd is made from the patch, so the two aren't independent. openQMG seems to be, and agrees on the packing of animations. It takes the field for the end of the colours, which has 2 bytes in the other two, for one of 4 bytes.
- Still to find: reverse engineering of the QG kind

## Sources

- Date: <https://projectzero.google/2020/07/mms-exploit-part-1-introduction-to-qmage.html>
- [Decoder](https://ffmpeg.org/pipermail/ffmpeg-devel/2024-November/336379.html) and [reader for the file](https://ffmpeg.org/pipermail/ffmpeg-devel/2024-November/336380.html) for FFmpeg
- [`qmg-format.md`](https://github.com/minhmc2007/openQMG/blob/df580efce2c236f850f5a3cd5919dc2c85d47062/docs/qmg-format.md) of openQMG
- [`FORMAT.md`](https://github.com/BroBordd/qmgd/blob/4a15886a0bd29b92c62a987d6f6951062ed8b3da/docs/FORMAT.md), [`header.c`](https://github.com/BroBordd/qmgd/blob/4a15886a0bd29b92c62a987d6f6951062ed8b3da/src/header.c), [`decode_a9ll.c`](https://github.com/BroBordd/qmgd/blob/4a15886a0bd29b92c62a987d6f6951062ed8b3da/src/decode_a9ll.c) and [`decode_w2pass.c`](https://github.com/BroBordd/qmgd/blob/4a15886a0bd29b92c62a987d6f6951062ed8b3da/src/decode_w2pass.c) of qmgd
- [MMS Exploit Part 1](https://projectzero.google/2020/07/mms-exploit-part-1-introduction-to-qmage.html)
- [Part 2](https://projectzero.google/2020/07/mms-exploit-part-2-effective-fuzzing-qmage.html)
