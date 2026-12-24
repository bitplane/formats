---
id: modern-bitmap-mbm
name: "Modern BitMap (MBM)"
also_known_as: ["MyBitmap", "4Neurons MBM"]
kinds: ["raster image"]
extensions: ["mbm"]
mime_types: []
platforms: ["Windows"]
developers: ["4Neurons", "Grzegorz Wróbel"]
first_released: "<=2012"
date_basis: "sourced limit: last revision of the specification, 9 October 2012"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "second reader"]
---

# Modern BitMap (MBM)

A small picture format made to be simpler than BMP and still to allow transparency at almost every number of colours, even with only two. The files have a header of 12 bytes and can be packed in several simple ways. It comes with a free Windows program called MyBitmap.

## How to recognise it

The file starts with the letters `MB`. After the width and the height, two bytes at offsets 10 and 11 give the type (0 to 5) and the subtype (0 to 4).

Two other formats use `.mbm`: the pictures of Symbian phones, [EPOC MBM](../e/epoc-mbm.md), and those of the game Kerbal Space Program, [Kerbal Space Program MBM](../k/kerbal-space-program-mbm.md).

## Versions and variants

The type and the subtype together choose the kind of picture and the way it is packed. See the table below. The two "semi-advanced" kinds, 4.2 and 5.3, were added later, and MyBitmap knows them from version 1.06 on.

## What opens it

| Program | What it does |
|---|---|
| [MyBitmap](https://www.4neurons.com/other/mbm/mbm.html) (free, Windows) | makes, edits and converts them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [MBM.TXT](https://www.4neurons.com/other/mbm/MBM.TXT), the specification by the maker
- [MBM-SAC.txt](https://www.4neurons.com/other/mbm/MBM-SAC.txt), the two "semi-advanced" kinds of packing

## Samples

The archive with MyBitmap on [the format's page](https://www.4neurons.com/other/mbm/mbm.html) holds some sample pictures.

## Original software

MyBitmap, by 4Neurons. Its [list of versions](https://www.4neurons.com/other/mbm/Versions.txt) goes from 0.9 to 1.10.

## Related formats

- [BMP](../b/bmp.md): the format that this one wanted to replace
- [EPOC MBM](../e/epoc-mbm.md) and [Kerbal Space Program MBM](../k/kerbal-space-program-mbm.md): unrelated, same ending

## Technical specification

Numbers are little endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `MB` |
| 2 | 4 | width |
| 6 | 4 | height |
| 10 | 1 | type |
| 11 | 1 | subtype; 0 means not packed |
| 12 | | palette, if the type has one, then the pixels |

A colour takes four bytes: transparency, red, green, blue. Transparency 0 is solid and 255 is fully clear, the reverse of the usual alpha value.

| Type | Pixels | Palette |
|---|---|---|
| 0 | 1 bit | 2 colours |
| 1 | 1 bit: 0 is the opposite of the background, 1 is clear | none |
| 2 | 1 byte | subtype 0: 256 colours. Other subtypes: a 2-byte number (1 to 256), then that many colours |
| 3 | 1 byte of transparency: 0 is the opposite of the background, 255 is clear | none |
| 4 | red, green, blue | none |
| 5 | transparency, red, green, blue | none |

Colours that a short palette leaves out count as 0, 0, 0, 0. In an unpacked picture of type 0 the unused bits at the end of a line are 0.

**Simple packing**

| Type and subtype | How it works |
|---|---|
| 0.1, 1.1 | one byte for each run: the upper 7 bits are the length less 1, the lowest bit is the colour |
| 2.1, 3.1 | pairs of bytes: length less 1, colour |
| 2.2 | byte 255 starts a run: length less 4, colour. Any other byte is one pixel |
| 2.3 | 128 colours at most. A byte of 128 or more starts a run: its lower 7 bits are the length less 3, and the colour follows. Any other byte is one pixel |
| 2.4 | like 2.2; also, byte 254 starts a long run: 2 bytes with the length less 260, then the colour |
| 4.1 | length less 1 in one byte, then red, green, blue |
| 5.1 | length less 1 in one byte, then the four bytes of the colour |
| 5.2 | a first byte other than 255 is the start of a normal pixel. After 255 comes a byte: 0 for a single pixel, 2 or more for the length of a run, 1 for a long run with its length in the next 2 bytes. The four bytes of the colour follow |

In 5.2, a fully clear pixel always has 0 for red, green and blue. For the long run the text says "(WORD-256) describes number of pixels". By the pattern of the other lines the file probably holds the length less 256, so that 256 has to be added.

**Semi-advanced packing (4.2 and 5.3).** The data is a row of blocks.

- A first byte from 1 to 255 is the number of unpacked pixels that follow.
- A first byte of 0 starts a packed block. The colour of the current pixel comes next. Then each byte tells how far it is to the next pixel of the same colour, counted from the one before.
- In that list, 0 ends the block.
- In that list, 255 means a run of the same colour. If the top bit of the next byte is 0, the byte is the length less 2. If it is 1, the other 7 bits and the byte after it make a 15-bit number, high bits first, which is the length less 130.

So one block can set pixels far ahead, and later blocks fill the gaps that are left.

**Showing a picture.** With t for the transparency, a colour is (t x background + (255 - t) x picture) / 255. For type 3 the picture colour is 255 less the background.

## Open questions and notes

- The specification doesn't say which row comes first, or whether runs may go on from one line into the next.
- The last sentence about blocks filling gaps is a conclusion from the rules, not a statement of the specification.
- No other program or independent reader was found.
- The author asks others not to extend the format.
- Types from 6 up are reserved.

## Sources

- [MBM.TXT](https://www.4neurons.com/other/mbm/MBM.TXT)
- [MBM-SAC.txt](https://www.4neurons.com/other/mbm/MBM-SAC.txt)
