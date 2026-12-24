---
id: spiht
name: "SPIHT coded images"
also_known_as: ["Set Partitioning in Hierarchical Trees", "ImShrinker IMS", "QccPack SPIHT bitstream", "RPI lsp"]
kinds: ["raster"]
extensions: ["ims", "lsp"]
mime_types: []
platforms: ["Windows", "Unix"]
developers: ["Amir Said", "William A. Pearlman", "René Puschinger", "James E. Fowler"]
first_released: "<=1996"
date_basis: "sourced limit: the project's home page in the archive is dated 19 January 1996"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples", "documentation"]
---

# SPIHT coded images

SPIHT is a way of coding a wavelet-transformed picture so that the file can be cut off at any point and still gives a picture, only a coarser one. Amir Said and William Pearlman published it in June 1996. There is no common file format: each program puts its own header in front, and the files of one can't be read by another. This page covers the programs of the inventors and two open ones, QccPack and ImShrinker.

## How to recognise it

ImShrinker's files begin with the letters `IMS`, and its manual uses the ending `.ims`. QccPack's files and, as far as is known, those of the first programs have no signature. The inventors' program `lsp` uses the ending `.lsp`.

## Versions and variants

| Program | What it writes | Known layout |
| --- | --- | --- |
| `codetree`, `fastcode`, `progcode`, `codecolr` (Rensselaer Polytechnic Institute, 1995 and 1996) | SPIHT with or without arithmetic coding; `progcode` can work without loss; `codecolr` is for three colours | Only that the header takes 6 or 7 bytes |
| `lsp` (same authors, 1996) | Another wavelet method of the same authors, chosen because it needs no patent: lossless or nearly so, for up to 256 colour components | None. The header of the original picture is copied into the file, and a 32-bit check sum guards the lossless files |
| QccPack, `spihtencode` | Grey pictures, with or without arithmetic coding | See below |
| ImShrinker (2008, revised 2013) | Grey and colour pictures, no arithmetic coding | See below |

QccPack also has a form for picture stacks (`spihtencode3d`), which isn't described here.

## What opens it

| Program | What it does |
|---|---|
| [QccPack](https://github.com/echristophe/QccPack) | `spihtdecode` turns its own files into pictures. The user has to know which wavelet and which border rule were used, because the file doesn't say |
| [ImShrinker](https://github.com/rene-puschinger/imshrinker) | writes and reads its own `.ims` files, from and to PGM and PPM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [spiht.c](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPackWAV/lib/spiht.c), QccPack's coder and decoder, with [bit_buffer.c](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPack/lib/bit_buffer.c) and [binary_values.c](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPack/lib/binary_values.c) for the order of bits and bytes.
- [QccWAVspihtEncode manual page](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPackWAV/lib/man3/QccWAVspihtEncode.3) and [spihtencode manual page](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPackWAV/utils/man1/spihtencode.1): what the header holds, and how the coder compares with the original programs. It was written from the published article, not from the inventors' source.
- [Encoder.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/Encoder.cc), [Decoder.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/Decoder.cc), [SPIHT.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/SPIHT.cc), [BitIOStream.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/BitIOStream.cc) and [Image.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/Image.cc) of ImShrinker.
- [SPIHT.doc](https://web.archive.org/web/20010405000000id_/http://www.cipr.rpi.edu/research/SPIHT/EW_Code/SPIHT.doc) and [lsp.doc](https://web.archive.org/web/20010405000000id_/http://www.cipr.rpi.edu/research/SPIHT/EW_Code/lsp.doc), the instructions of the first programs, from an archived copy. They don't describe the files.

## Samples

None recorded yet.

## Original software

- [List of the first programs](https://web.archive.org/web/20010405000000id_/http://www.cipr.rpi.edu/research/SPIHT/spiht3.html), for Windows, Solaris, AIX, IRIX and Linux, in an archived copy. The university's site is gone. The authors gave the programs out for study only and forbade passing them on.

## Related formats

- [J Wavelet Image Codec](../j/j-wavelet-image-codec.md), another picture coder built on wavelets.
- [PBM / PGM / PPM (Netpbm)](../p/pbm-pgm-ppm.md), the form in which ImShrinker takes and gives its pictures.

## Technical specification

**Method.** The mean is taken off the picture, a wavelet transform is applied several times, and the numbers that come out are coded one bit plane at a time, from the highest down. Three lists are kept: single numbers still below the threshold (LIP), sets of numbers still below it (LIS), and numbers already above it (LSP). In each plane

1. every entry of LIP gets one bit, 1 if it has reached the threshold; a 1 is followed by a bit for the sign, and the entry moves to LSP;
2. every set of LIS gets one bit, 1 if any number in it has reached the threshold. For a set of type A (all descendants of a position) a 1 is followed by the direct children, coded as in step 1, those that stay below going to the end of LIP; the set then goes to the end of LIS as type B (all descendants without the children) if there are grandchildren. For a set of type B a 1 replaces it with one type A set for each child. New entries at the end of the list are still handled in the same plane;
3. every number that was in LSP before this plane gets its next lower bit.

The threshold is then halved. Coding stops at the wanted length, in the middle of a plane if need be. A sign bit of 1 means negative. The children of a position (x, y) outside the coarsest band lie at (2x, 2y), (2x+1, 2y), (2x, 2y+1) and (2x+1, 2y+1).

**ImShrinker.** Bits are written from the highest bit of each byte down, and numbers with their highest bit first. The fields follow each other without padding:

| Bits | Meaning |
| --- | --- |
| 24 | `IMS` |
| 6 | Number of wavelet stages |
| 12 | Width |
| 12 | Height |
| 10 | Columns added at the right |
| 10 | Rows added at the bottom |
| 1 | 1 for colour |
| 29 each | Length in bits of the coded data: one number for grey, three for colour (Y, Cb, Cr) |
| 8 each | Mean, one or three numbers |

For each component follow 8 bits with the number of the highest bit plane, and then the coded bits. The coder looks at the length only after a bit is written, so one bit more than the number says is written, and the 8 bits aren't counted. The coder gives 60 percent of the space to Y and 20 to each of the others. The file is filled up with zero bits.

- The size is made a multiple of 2 to the power of (stages + 1) with the added columns and rows, which hold the mirrored edge.
- The transform is the 9/7 wavelet in lifting steps with the factors -1.586134342, -0.05298011854, 0.8829110762 and 0.44355068522; low values are then multiplied by 1.149604398 and high values divided by it. Rows are transformed before columns. The results are cut to whole numbers towards zero.
- In the coarsest band the positions are taken in groups of 2x2. The upper left one of a group has no children. The other three have theirs in the bands to the right, below, and diagonally below; with a band of w by h positions, the first child of (x, y) lies at x + w - 1 if x is odd, otherwise x, and at y + h - 1 if y is odd, otherwise y.
- Colours: Y = 16 + 0.257 R + 0.504 G + 0.097 B, Cb = 128 - 0.148 R - 0.291 G + 0.439 B, Cr = 128 + 0.439 R - 0.368 G - 0.071 B.

**QccPack.** Bits are written from the lowest bit of each byte up. The header takes 17 bytes and one bit:

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | Number of wavelet stages |
| 1 | 4 | Height, big-endian |
| 5 | 4 | Width, big-endian |
| 9 | 4 | Mean of the picture, floating point, big-endian |
| 13 | 4 | Number of the highest bit plane, big-endian |
| 17 | 1 bit | 1 if the rest is arithmetic coded |

The coded bits follow at once, in the bit after that. The wanted length counts the header too.

- By default the picture goes through five stages of the Cohen-Daubechies-Feauveau 9/7 wavelet with mirrored borders. Another wavelet, another border rule, perceptual weights or a transparency mask can be chosen, and none of that is written to the file.
- Every position of the coarsest band has three children, one in the same place of each of the three bands beside it: right, below, then diagonal. The other positions have their four children in the order (2x, 2y), (2x, 2y+1), (2x+1, 2y), (2x+1, 2y+1), so the order differs from ImShrinker's.
- A decoded number starts at one and a half times the threshold; each further bit adds or takes off half of the threshold of its plane.
- With arithmetic coding, blocks of 2x2 numbers are handled together: the bits of those that are still below the threshold form one symbol. The model has 65 contexts, chosen by which of the four numbers were above the threshold before.

## Open questions and notes

- QccPack's manual says that its results differ a little from those of the first programs, because the article leaves some details open.
- The arithmetic coder of QccPack was not followed in detail for this page.

## Sources

- Date: [home page of the project](https://web.archive.org/web/20010405000000id_/http://www.cipr.rpi.edu/research/SPIHT/), archived copy
- [ImShrinker's description](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/README.md)
- [spiht.c](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPackWAV/lib/spiht.c)
- [bit_buffer.c](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPack/lib/bit_buffer.c)
- [binary_values.c](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPack/lib/binary_values.c)
- [QccWAVspihtEncode manual page](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPackWAV/lib/man3/QccWAVspihtEncode.3)
- [spihtencode manual page](https://github.com/echristophe/QccPack/blob/880199dd19bdea53e5bbd7f87bb9d90d51eabc52/src/libQccPackWAV/utils/man1/spihtencode.1)
- [Encoder.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/Encoder.cc)
- [Decoder.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/Decoder.cc)
- [SPIHT.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/SPIHT.cc)
- [BitIOStream.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/BitIOStream.cc)
- [Image.cc](https://github.com/rene-puschinger/imshrinker/blob/847f13159ba3c2fbef5d45353aa5e27b0f7f8fd9/src/Image.cc)
- [SPIHT.doc](https://web.archive.org/web/20010405000000id_/http://www.cipr.rpi.edu/research/SPIHT/EW_Code/SPIHT.doc)
- [lsp.doc](https://web.archive.org/web/20010405000000id_/http://www.cipr.rpi.edu/research/SPIHT/EW_Code/lsp.doc)
