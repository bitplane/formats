---
id: ethornell-bf-movie
name: "BF_Movie frame sequence"
also_known_as: ["BF_Movie"]
kinds: ["animation"]
extensions: ["bm"]
mime_types: []
platforms: ["Windows"]
developers: ["Buriko"]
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
needs: ["date", "samples"]
---

# BF_Movie frame sequence

A sequence of pictures that the Ethornell engine (Buriko General Interpreter) draws one after the other, used in visual novels for moving figures and small films. There are two kinds: one without loss, and one that uses the packing of the engine's lossy picture.

## How to recognise it

Starts with the 15 characters `BF_Movie_______` and a zero byte.

## Versions and variants

| Type at 0x10 | How it is packed |
|---|---|
| 0 | without loss, with copies from the frame before |
| 10000, 10001 (hex) | frames as in version 2 of [CompressedBG picture](../e/ethornell-compressedbg.md) |

## What opens it

| Program | What it does |
|---|---|
| [OpenBGI](https://github.com/Cytlan/openbgi) | a rebuild of the engine; writes a PNG for each frame and can pack them again |
| [ethornell-rs](https://github.com/xmoezzz/ethornell-rs) | a rebuild of the engine, which reads the types 10000 and 10001. Some of its commits are marked as written with Claude |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenBGI, `bfmovie.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/bfmovie.md): describes both kinds
- [ethornell-rs, `bf_movie.rs`](https://github.com/xmoezzz/ethornell-rs/blob/28c5294b80d554e6c7e6d49f6d16d9994b6bc66d/crates/ethornell-image/src/cbg/bf_movie.rs): the second kind

## Samples

None recorded yet.

## Original software

- [Sen no Hatou, Tsukisome no Kouki, trial](https://august-soft.com/hatou/trial.html), August, 2016, the maker's page with the trial, for Windows
- [Fortune Arterial, trial](https://august-soft.com/fa/download.html), August, 2011, the maker's page with the trial, for Windows
- [Aokana: Four Rhythms Across the Blue at Steam](https://store.steampowered.com/app/1044620/Aokana__Four_Rhythms_Across_the_Blue/), Sprite, for Windows, for sale. Whether they hold films of this kind was not checked

## Related formats

- [CompressedBG picture](../e/ethornell-compressedbg.md): the still picture with the same packing
- [Ethornell BGI raw picture](../e/ethornell-bgi.md): the raw picture of the engine

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `BF_Movie_______` and a zero byte |
| 0x10 | 4 | type |
| 0x14 | 4 | width |
| 0x18 | 4 | height |
| 0x1C | 4 | bits per pixel: 24 or 32 |
| 0x20 | 4 | kind of pixels wanted: 1 for 24 bits, 2 for 32 |
| 0x24 | 4 | frames in a second |
| 0x28 | 4 | number of frames |

**Type 0.** From 0x40 a table with four bytes for each frame: its place in the file. A frame ends where the next one starts. Each frame has three layers:

1. Huffman data: the count of symbols and 256 weights as numbers of variable length (seven bits in a byte, lowest group first), then the bits, read from the lowest. The tree joins the two lightest nodes again and again; here the bit 1 leads to the lighter one. On a tie a byte value goes before a joined node, the lower value first, and of two joined nodes the later one goes first. Values with weight 0 aren't in the tree.
2. Runs: the full length in four bytes, then pairs of such numbers. The first of a pair is a count of bytes 80 (hex), the second a count of plain bytes that follow.
3. Pixels. In the first frame each byte is the difference to the mean of the pixel to the left and the one above, and rows are filled up to four bytes. Later frames start with one bit for each block of 8 by 8 pixels, which says whether it changes; the blocks go row by row, and the lowest bit is first. Then come the masks of all blocks that change, eight bytes each, one for each row, with the lowest bit for the left pixel. After all the masks the pixels follow, block by block. Where the mask bit is set, the pixel is the old one plus one difference with sign for each channel. Where it is clear, there is either the byte 80, for a transparent pixel, or two bytes with sign, sideways and down, that say how far away in the old frame the pixel to copy is.

**Types 10000 and 10001.** At 0x2C stands after how many frames a whole one comes. The two tables of divisors are at 0x40, 64 bytes each and in clear; the table of places starts at 0xC0. A frame is made like version 2 of the still picture: the weights of the two Huffman trees, the places of the bands and of the alpha part, counted from the start of the frame, then the bands. The count of values in a band covers only the blocks that are there. The bit for each block at the start of a band says whether the block is in this frame; the others keep the old pixels. The alpha part of type 10001 starts with a number: 1 for the whole plane, 2 for some blocks only. Kind 2 has a count of bytes (four bytes), 256 weights and Huffman data as in the bands. The bytes are one bit for each block of the picture, lowest first, then 64 alpha values for each block whose bit is set. Type 10000 always has the whole plane and leaves the number out.

## Open questions and notes

ethornell-rs can't read type 0; OpenBGI is the only reader found for it.

## Sources

- Date: no source
- [OpenBGI, `bfmovie.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/bfmovie.md)
- [ethornell-rs, `bf_movie.rs`](https://github.com/xmoezzz/ethornell-rs/blob/28c5294b80d554e6c7e6d49f6d16d9994b6bc66d/crates/ethornell-image/src/cbg/bf_movie.rs)
