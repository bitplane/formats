---
id: ethornell-compressedbg
name: "CompressedBG picture"
also_known_as: ["CBG", "CompressedBG", "CompressedBG_MT"]
kinds: ["raster"]
extensions: []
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

# CompressedBG picture

The packed picture of Ethornell (Buriko General Interpreter), a Japanese engine for visual novels. There is a kind without loss and a later one that works much like JPEG. The files usually have no ending and sit in the engine's archives.

## How to recognise it

Starts with the 15 characters `CompressedBG___` and a zero byte. One variant starts with `CompressedBG_MT` and a zero byte.

## Versions and variants

| Variant | How it is packed |
|---|---|
| version 1 (GARbro also takes 0) | without loss: differences, runs of zeroes, Huffman codes |
| version 2 | with loss: cosine transform like JPEG, with an extra alpha part without loss |
| `CompressedBG_MT` | the packing of version 1 in separate strips, without scrambling; used by HuneX in the Steam release of Witch on the Holy Night |

OpenBGI's notes tie them to versions of the engine: version 1 from engine 1.64, version 2 from 1.573.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows versions 0 to 2 and `CompressedBG_MT` |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows versions 1 and 2 |
| [msg-tool](https://github.com/lifegpc/msg-tool) | reads the picture |
| [OpenBGI](https://github.com/Cytlan/openbgi) | a rebuild of the engine; writes PNG files, and packs pictures again as version 1 |
| [ethornell-rs](https://github.com/xmoezzz/ethornell-rs) | a rebuild of the engine, which also reads `CompressedBG_MT`. Some of its commits are marked as written with Claude |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |
| [hunex-tools](https://github.com/aaronbamblett/hunex-tools) | reads and writes `CompressedBG_MT` |
| [mahoyo_tools](https://github.com/loicfrance/mahoyo_tools) | reads and writes `CompressedBG_MT` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OpenBGI, `pictures.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/pictures.md): describes versions 1 and 2, with the checks and the tables
- [OpenBGI, `archives.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/archives.md): the number generator of the key
- [GARbro, `ImageCBG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ethornell/ImageCBG.cs)
- [arc_unpacker, folder `cbg`](https://github.com/vn-tools/arc_unpacker/tree/215154430ec138e7228b138c57940538017520a0/src/dec/bgi/cbg)
- [msg-tool, `cbg.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/bgi/image/cbg.rs)
- [ethornell-rs, `cbg.rs`](https://github.com/xmoezzz/ethornell-rs/blob/28c5294b80d554e6c7e6d49f6d16d9994b6bc66d/crates/ethornell-image/src/cbg.rs) and [`mt.rs`](https://github.com/xmoezzz/ethornell-rs/blob/28c5294b80d554e6c7e6d49f6d16d9994b6bc66d/crates/ethornell-image/src/cbg/mt.rs): the second is for `CompressedBG_MT`
- [hunex-tools, `cbg-format.md`](https://github.com/aaronbamblett/hunex-tools/blob/83ee9510acfd50c0d6e94710507d2bd0ecc474aa/docs/formats/cbg-format.md): written description of `CompressedBG_MT`, checked on 537 files
- [mahoyo_tools, `cbg.py`](https://github.com/loicfrance/mahoyo_tools/blob/2d3f47c8cc3c31ad1f5d4c62b1726ce460331ae2/cbg.py): the same variant
- [GARbro, `HuneX/ImageCBG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/HuneX/ImageCBG.cs): the same variant

## Samples

None recorded yet.

## Original software

- [Sen no Hatou, Tsukisome no Kouki, trial](https://august-soft.com/hatou/trial.html), August, 2016, the maker's page with the trial, for Windows
- [Fortune Arterial, trial](https://august-soft.com/fa/download.html), August, 2011, the maker's page with the trial, for Windows
- [Aokana: Four Rhythms Across the Blue at Steam](https://store.steampowered.com/app/1044620/Aokana__Four_Rhythms_Across_the_Blue/), Sprite, for Windows, for sale

Which of the two kinds of picture each game holds was not checked

## Related formats

- [Ethornell BGI raw picture](../e/ethornell-bgi.md): the raw picture of the engine
- [BF_Movie frame sequence](../e/ethornell-bf-movie.md): moving pictures with the same packing as version 2
- [JPEG](../j/jpeg.md): works on the same idea as version 2

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `CompressedBG___` and a zero byte |
| 0x10 | 2 | width |
| 0x12 | 2 | height |
| 0x14 | 4 | bits per pixel: 8, 16, 24 or 32 |
| 0x18 | 8 | two numbers that OpenBGI copies to the raw picture |
| 0x20 | 4 | size of the data after the Huffman step (version 1) |
| 0x24 | 4 | key |
| 0x28 | 4 | length of the scrambled part |
| 0x2C | 1 | check: sum of the bytes of that part, once in clear |
| 0x2D | 1 | check: all its bytes joined by XOR |
| 0x2E | 2 | version |
| 0x30 | | the scrambled part, then the rest |

**The scrambled part.** From each byte the next output of a number generator is taken away. The generator starts with the key from the header. For each step: `lo = 20021 * (key & FFFF)`, `hi = (20021 * (key >> 16) + 346 * key + (lo >> 16)) & FFFF`, the new key is `(hi << 16) + (lo & FFFF) + 1`, and the output is the low byte of `hi`.

**Whole numbers of variable length** have seven bits in each byte, lowest group first; the top bit says that another byte follows.

**Version 1.**

1. The scrambled part has 256 such numbers: how often each byte value occurs. A Huffman tree is made from them by joining the two lightest nodes again and again; the lighter one gets the bit 0. On a tie the earlier one goes first, and a new node stands behind all others. Values that never occur aren't in the tree.
2. The rest of the file is the Huffman data, read from the top bit of each byte.
3. The result is a list of runs: a number and that many plain bytes, then a number and that many zeroes, and so on in turn.
4. Each byte is the difference to the mean, rounded down, of the same channel in the pixel to the left and the pixel above. In the first row and column only the one that exists is used. With 16 bits this is done for each of the two bytes by itself.

Rows go from top to bottom without filling. Pixels are grey, 16 bits with 5 for red, 6 for green and 5 for blue (blue lowest), or blue, green, red and alpha.

**Version 2.**

1. The scrambled part has two tables of 64 bytes with the divisors, the first for brightness, the second for colour. They stand row by row, not in zigzag order. They are multiplied by the usual factors of the fast cosine transform.
2. Then come, in clear, 16 and 176 numbers of variable length for two Huffman trees: one for the first value of a block, one for the others. The trees are made as in version 1.
3. Then a table with four bytes for each band of eight rows, and one more for the alpha part. The places count from the start of the Huffman numbers.
4. A band starts with one bit for each block, filled up to whole bytes, and the count of its values as a number of variable length. Then come bits, read from the top bit of each byte. All first values follow: a symbol gives the count of bits, and these bits the difference to the one before, written as in JPEG. One chain of differences runs through the whole band, over Y, Cb and Cr. Then, from the next whole byte on, the other values. Their symbols have the count of zeroes to skip in the low four bits and the count of value bits in the high four; 0 ends the block and 0F skips sixteen. The order is the zigzag of JPEG.
5. In a band all blocks of Y come first, then Cb, then Cr. The colour parts have the full size. A picture with 8 bits has only Y. After the cosine transform, with its division by 8, 128 is added to all three, and the colours are worked out as in JPEG.
6. With 32 bits, the last place in the table points to the alpha values. They start with the number 1 in four bytes. Then a flag byte, read from the lowest bit, says for eight items whether a plain byte (0) or a copy (1) follows. A copy has 16 bits: the lowest 6 bits, with sign, are the way to the side; the next 3 bits are 0 for the same row, else 8 minus the number of rows up (7 is one row up); the highest 7 bits are the length less 3.

Width and height are rounded up to a multiple of 8 for this.

**CompressedBG_MT.** Four readers agree on this layout. All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 16 | `CompressedBG_MT` and a zero byte |
| 0x10 | 4 | width |
| 0x14 | 4 | height |
| 0x18 | 4 | rows in a strip; 60 in all 537 files that the author of hunex-tools has read |
| 0x1C | 4 | bits per pixel: 8, 24 or 32 |
| 0x20 | 16 | zeroes |
| 0x30 | 4 for each strip | place of the strip in the file |

The last strip has the rows that are left. Each strip stands by itself and has three parts:

1. The count of bytes after the Huffman step, in four bytes.
2. 256 numbers of variable length, one for each byte value: seven bits in a byte, lowest first, with the top bit set if more follow. They aren't scrambled.
3. The Huffman data, read from the lowest bit of each byte. The code comes from the 256 numbers: again and again, the two entries with the smallest numbers are joined, and the smaller one gets the bit 0. On a tie the earlier one goes first. Values with the number 0 aren't in the code.

The result is a list of runs. Plain bytes and zeroes take turns, plain bytes first, and each run starts with its length as a number of variable length. The bytes are differences: to each one is added the average, rounded down, of the same channel in the pixel to the left and the pixel above. In the first row of a strip only the left pixel counts, in the first column only the one above. Pixels are blue, green, red and alpha; with 8 bits there is one grey value.

## Open questions and notes

- The 16-bit kind is in GARbro and ethornell-rs; OpenBGI's list has only 8, 24 and 32 bits.
- `CompressedBG_MT` is known from files of a game by HuneX, and GARbro files it under "HUNEX General Game Engine". ethornell-rs reads it too, but says nothing about where it occurs in Ethornell games.

## Sources

- Date: no source
- [OpenBGI, `pictures.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/pictures.md)
- [OpenBGI, `archives.md`](https://github.com/Cytlan/openbgi/blob/e6e9e24790d72ed3c4162092062f7425e82223ab/docs/dev/formats/archives.md)
- [GARbro, `ImageCBG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ethornell/ImageCBG.cs)
- [arc_unpacker, folder `cbg`](https://github.com/vn-tools/arc_unpacker/tree/215154430ec138e7228b138c57940538017520a0/src/dec/bgi/cbg)
- [msg-tool, `cbg.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/bgi/image/cbg.rs)
- [ethornell-rs, `cbg.rs`](https://github.com/xmoezzz/ethornell-rs/blob/28c5294b80d554e6c7e6d49f6d16d9994b6bc66d/crates/ethornell-image/src/cbg.rs)
- [`mt.rs`](https://github.com/xmoezzz/ethornell-rs/blob/28c5294b80d554e6c7e6d49f6d16d9994b6bc66d/crates/ethornell-image/src/cbg/mt.rs)
- [hunex-tools, `cbg-format.md`](https://github.com/aaronbamblett/hunex-tools/blob/83ee9510acfd50c0d6e94710507d2bd0ecc474aa/docs/formats/cbg-format.md)
- [mahoyo_tools, `cbg.py`](https://github.com/loicfrance/mahoyo_tools/blob/2d3f47c8cc3c31ad1f5d4c62b1726ce460331ae2/cbg.py)
- [GARbro, `HuneX/ImageCBG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/HuneX/ImageCBG.cs)
