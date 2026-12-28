---
id: adorage-ssa
name: "Adorage animation (FEE)"
also_known_as: ["Super Smooth Animation", "SSA"]
kinds: ["animation"]
extensions: ["awm", "ado"]
mime_types: []
platforms: ["Amiga"]
developers: ["proDAD"]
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
needs: ["date", "samples", "specification"]
---

# Adorage animation (FEE)

Animations of the Amiga program Adorage by proDAD. SSA stands for Super Smooth Animation. Each frame has a block of codes for every bit plane that says which words of the plane change. The later kind of the program ClariSSA works in a similar way, see [IFF-SSA](../i/iff-ssa.md).

## How to recognise it

The first bytes are `00 0D` and the text `FEE_Anim_V1.0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts it. Its list of formats says that this isn't always right yet |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- MultimediaWiki: [description](https://wiki.multimedia.cx/index.php?title=Adorage_SSA)
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/ssa.rs`: a reader

## Samples

None recorded yet.

## Original software

- [Adorage 2.01](https://archive.org/details/Adorage_v2.01_1993-08-21_ProDAD_AGA), proDAD, 21 August 1993, for the Amiga
- The maker still has [a program with this name](https://www.prodad.com/), but it is another one, for Windows

None of them was opened for this page.

## Related formats

- [IFF-SSA](../i/iff-ssa.md): the later kind

## Technical specification

Numbers have the high byte first. Three parts come first, each with its size in 2 bytes in front:

1. the text `FEE_Anim_V1.0`
2. the format, at least 14 bytes, with 2 bytes for each number: width, height, number of planes (1 to 6 or 8), width and height as they are packed. The rest is unknown. The packed width is a multiple of 16
3. the palette: a byte with the number of planes, then red, green and blue for each colour, 1 byte each

After them stand six numbers of 4 bytes. One of them is the number of frames, see the notes.

**Frames.** Each frame has one block for each plane, the lowest bit first. A block has its size (4 bytes, without these 4) and then 10 bytes without meaning, which count in the size. The rest are the codes. A plane doesn't change if the size is below 16. The highest bit of a byte is the left pixel.

**Codes.** They work on words of 2 bytes. Each code is followed by a byte n. For most codes the action then happens n + 1 times, each time with data of its own. The position starts at the beginning of the plane for every code. A skip is a number of 2 bytes and counts **bytes**, from the beginning or from the end of the last action.

| Code | n + 1 times |
|---|---|
| 0x04, 0x0C | skip, byte a, byte b, words, skip, words. The first words are 2a + 2, the second 2b + 2. With 0x0C one more each |
| 0x08, 0x10 | skip, byte a, byte b, two words, skip, two words. The first pair is written a + 1 times, the second b + 1 times. With 0x10 the first word of the pair once more each time |
| see below | skip, and that many words |
| see below | skip and one word, which is written that many times |

| Words | Copy | Run | Words | Copy | Run |
|---|---|---|---|---|---|
| 1 | 0x14 | | 9 | 0x48 | 0x68 |
| 2 | 0x18 | 0x4C | 10 | 0x6C | 0x70 |
| 3 | 0x1C | 0x50 | 11 | 0x74 | 0x78 |
| 4 | 0x34 | 0x54 | 12 | 0x7C | 0x80 |
| 5 | 0x38 | 0x58 | 13 | 0x84 | 0x88 |
| 6 | 0x3C | 0x5C | 14 | 0x8C | 0x90 |
| 7 | 0x40 | 0x60 | 15 | 0x94 | 0x98 |
| 8 | 0x44 | 0x64 | 16 | 0x9C | 0xA0 |

These codes act only once, and n has another meaning:

| Code | Data |
|---|---|
| 0x00 | end of the plane, n is 0 |
| 0x20, 0x24 | skip, then 2 × (n + 1) words to copy |
| 0x2C | the same with one word more |
| 0x28 | skip and two words, which are written n + 1 times as a pair |
| 0x30 | the same, and the first word once more |

## Open questions and notes

- By the description the third of the six numbers is the number of frames and the fourth that of blocks or planes. The reader takes the fourth for the frames, but only looks whether it is 0.
- The description says that blocks with a size of 12 or 16 stand for no change. The reader passes over blocks of 16 only where a frame starts, and there without counting a frame.
- The reader assumes 15 frames in a second. The file isn't known to say it.
- Both texts are by the same person, so this rests on one view of the format.

## Sources

- Date: no source
- [description](https://wiki.multimedia.cx/index.php?title=Adorage_SSA)
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
