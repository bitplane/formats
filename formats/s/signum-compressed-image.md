---
id: signum-compressed-image
name: "Signum! Compressed Image (IMC)"
also_known_as: []
kinds: ["raster"]
extensions: ["imc", "pac"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Application Systems Heidelberg"]
first_released: "<=1987"
date_basis: "sourced limit: the date of Signum 2.00 in the TOSEC collection, 6 November 1987"
registry_ids:
  just_solve: "Signum! Compressed Image (IMC)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["signumBitmap"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Signum! Compressed Image (IMC)

This file format is used for the images that are embedded into Signum! 1/2 documents.

## How to recognise it

Files start with `bimc0002`.

## Versions and variants

Only `bimc0002` is described in the sources read.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads; no writing |
| [Signum! Document Toolbox](https://github.com/Xiphoseer/sdo-tool/tree/47826eb3ee9c99182f249431654131b37d0988c5) (Rust) | reads the pictures and turns whole documents into PDF |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Signum! Document Toolbox](https://github.com/Xiphoseer/sdo-tool)

## Documentation

- [The Signum! image format (IMC)](https://github.com/Xiphoseer/sdo-tool/blob/47826eb3ee9c99182f249431654131b37d0988c5/docs/formats/bimc.md), worked out by the sdo-tool project
- [The same text on the project's site](https://sdo.dseiler.eu/formats/bimc)

## Samples

- [dexvert samples: signumBitmap](https://sembiance.com/fileFormatSamples/image/signumBitmap/)

## Original software

- The [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23) has `Signum v2.00 (1987-11-06)`, `Signum v2.01 (1988-02-23)` in German on two disks and `Signum v4.00 (1997-04-03)`, in its folders for applications

Signum 2.00 is there only in copies marked as bad. Changed copy: Signum! 3 is there only as a cracked version by Elite; no unchanged copy was found in that list. No program was opened for this page.

## Related formats

- [Signum! CDI image](../s/signum-cdi-image.md): another picture kind with the same name

## Technical specification

Black and white, 1 for black. Numbers have the high byte first.

| Offset | Size | Field |
| ---: | ---: | --- |
| 0 | 8 | `bimc0002` |
| 8 | 4 | packed size, without the signature |
| 12 | 2 + 2 | width, height |
| 16 | 2 + 2 | blocks across, blocks down |
| 20 | 4 | length of the stream of bits, in bytes |
| 24 | 4 | length of the stream of bytes |
| 28 | 2 | pattern for the last step |
| 30 | 10 | not known |
| 40 | | the stream of bits, then the stream of bytes |

The picture is cut into blocks of 16 × 16 pixels, from left to right and top to bottom. Bits are read from the highest down.

1. For each row of blocks, one bit: 0 means the whole row is empty.
2. If it is 1, one bit for each block in the row: 0 means the block is empty.
3. For each block that isn't empty, 2 bits with its kind, 0 to 3.

**Kind 3:** 32 plain bytes, two for each row of the block.

**Kinds 0 to 2:** four more bits say which quarters of 8 × 8 pixels are stored: top left, top right, bottom left, bottom right. The others are 0. A stored quarter begins with a byte, whose bits tell from the highest down which of its 8 rows are not 0. One byte follows for each of these rows. In kind 1 every row of the block, from the second on, is then combined (XOR) with the finished row above it. In kind 2 it is the row two above, from the third row on.

At the end every byte of the picture is combined (XOR) with the pattern: the even rows, counted from 0, with its first byte and the odd ones with the second.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Signum!_Compressed_Image_(IMC)), CC0
- [wuimg: `src/lib/signum.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/signum.c)
- [The Signum! image format (IMC)](https://github.com/Xiphoseer/sdo-tool/blob/47826eb3ee9c99182f249431654131b37d0988c5/docs/formats/bimc.md), also [on the project's site](https://sdo.dseiler.eu/formats/bimc)
- [Atari ST collection of TOSEC](https://archive.org/details/Atari_ST_TOSEC_2012_04_23): versions and dates
