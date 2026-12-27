---
id: abic
name: "ABIC"
also_known_as: ["Adaptive Bilevel Image Compression", "Bilevel Q-Coder"]
kinds: ["fax or scanned page"]
extensions: ["abic", "ica"]
mime_types: []
platforms: []
developers: ["IBM"]
first_released: "<=1988"
date_basis: "sourced limit: IBM Journal of Research and Development, November 1988"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "software that opens it", "MIME type"]
---

# ABIC

IBM's packing for black and white scans, also used for pictures of bank cheques. It is built on the Q-Coder, IBM's arithmetic coder. The packed data usually sits inside another format, but some programs also store it alone in a file.

## How to recognise it

Nothing. A bare file has no header, so the width and height must be known from somewhere else.

## Versions and variants

- ABIC packs one bit per pixel.
- Concatenated ABIC packs greys of 4 or 8 bits. It takes the first bit of all pixels, then the second bit of all pixels, and so on, and packs this long row of bits in one go.

## What opens it

| Program | What it does |
|---|---|
| [LEADTOOLS](https://www.leadtools.com/help/leadtools/v17/main/api/Dllaux/ABICFmt.htm) | library that reads and writes bare files with 1 or 4 bits per pixel (closed) |
| [ImageGear](https://help.accusoft.com/ImageGear/v19.2/Windows/DLL/IGDLL-08-015.html) | library that reads and writes it, bare or inside TIFF, AFP and IOCA; needs an extra part (closed) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [A multi-purpose VLSI chip for adaptive data compression of bilevel images](https://archive.decromancer.ca/bitsavers.org/pdf/ibm/IBM_Journal_of_Research_and_Development/326/arps.pdf), IBM Journal of Research and Development 32(6), 1988: the model, the coder and the table of states
- [US patent 6091854](https://patents.google.com/patent/US6091854A/en), IBM: the steps of a decoder, with the same table
- [IOCA Reference](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/ioca-reference-09.pdf), AFP Consortium, 2024: Concatenated ABIC

## Samples

None recorded yet.

## Original software

There is no original program: ABIC is a way of packing, made first for a chip.

## Related formats

- [IOCA / IBM MO:DCA image](../i/ioca-ibm-mo-dca-image.md): ABIC is one of its packings
- [BTIF bank image](../b/btif-bank-image.md): a kind of TIFF for cheques that can hold ABIC
- [JBIG](../j/jbig.md) and [JBIG2](../j/jbig2.md): later standards with a similar coder

## Technical specification

### The model

White is 0 and black is 1. The rows run from top to bottom, and each pixel from left to right is coded with a guess that depends on seven earlier pixels:

```
a b c d e
f g X
```

`X` is the pixel to be coded, and `c` is the one straight above it. The row above the picture counts as white. The seven pixels make 128 cases. Each case remembers which colour is more likely (white at the start) and a state from 0 to 29 (0 at the start).

### The states

Each state has a size Q for the less likely colour, given here in hex with 1000 for 1.0. "Less" is the next state after the less likely colour.

| State | Q | Less | State | Q | Less | State | Q | Less |
|---|---|---|---|---|---|---|---|---|
| 0 | AC1 | 0 | 10 | 381 | 8 | 20 | 059 | 18 |
| 1 | A81 | 0 | 11 | 301 | 9 | 21 | 053 | 19 |
| 2 | A01 | 1 | 12 | 2C1 | 10 | 22 | 027 | 20 |
| 3 | 901 | 2 | 13 | 281 | 11 | 23 | 017 | 21 |
| 4 | 701 | 3 | 14 | 241 | 12 | 24 | 013 | 21 |
| 5 | 681 | 4 | 15 | 181 | 13 | 25 | 00B | 23 |
| 6 | 601 | 5 | 16 | 121 | 14 | 26 | 007 | 23 |
| 7 | 501 | 5 | 17 | 0E1 | 15 | 27 | 005 | 25 |
| 8 | 481 | 6 | 18 | 0A1 | 16 | 28 | 003 | 25 |
| 9 | 441 | 7 | 19 | 071 | 17 | 29 | 001 | 27 |

After the more likely colour the state goes up by one, but only when the interval had to be doubled; 29 stays 29. When the less likely colour comes in state 0, the two colours also change places.

### The decoder

- The interval A starts at 1.0. The code value C starts with the first 12 bits of the data, the highest bit first.
- For each pixel, Q is taken off A. If C is smaller than Q, the pixel has the less likely colour, and A becomes Q. Otherwise Q is taken off C, and the pixel has the more likely colour.
- While A is below 1.0, A and C are doubled, and the next bit of the data goes into C.
- After a byte `FF`, the highest bit of the next byte is not data but a carry: it is added to the lowest bit of the `FF`. The other seven bits are data.
- There is no end mark. Reading stops when all pixels are there. The packer fills the last byte with zeros, and adds a byte `00` if the last one is `FF`.

Unlike the coder of [JBIG](../j/jbig.md), this one never swaps the two parts of the interval when the less likely one is the larger.

## Open questions and notes

- The paper and the patent give the same states. The paper doesn't say what the pixels beyond the left and right edges count as.
- LEADTOOLS uses the ending `.ica` for bare ABIC data. Others use it for [IOCA](../i/ioca-ibm-mo-dca-image.md).

## Sources

- Date: [IBM Journal of Research and Development 32(6)](https://archive.decromancer.ca/bitsavers.org/pdf/ibm/IBM_Journal_of_Research_and_Development/326/arps.pdf)
- Cheques: [IANA: image/prs.btif](https://www.iana.org/assignments/media-types/image/prs.btif)
- [US patent 6091854](https://patents.google.com/patent/US6091854A/en)
- [IOCA Reference](https://www.afpconsortium.org/uploads/1/1/8/4/118458708/ioca-reference-09.pdf)
