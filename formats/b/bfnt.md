---
id: bfnt
name: "BFNT"
also_known_as: ["BFNT+", "BFNTplus"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bft"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["noe"]
first_released: "<=1992"
date_basis: "sourced limit: revision 1.6 of the description is dated 16 November 1992"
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

# BFNT

BFNT is a Japanese file format for bitmap fonts and game characters. Each file holds a run of small pictures of one size, each with a character code, and may have its own colours. Its author, who signs as noe, made it so that such pictures could be moved between computers with different screens.

## How to recognise it

The first five bytes are `BFNT` and 1A hex. The author asks programs to go by these bytes and not by the ending. `.bft` has been the suggested ending since revision 1.5; before that there was no rule, and programs may still use endings of their own.

## Versions and variants

| Variant | What it means |
|---|---|
| BFNT and BFNT+ | both names are used in the description; one set of rules covers both |
| Revision 1.5 | had a "linked BFNT", with several fonts in one file, and two fields for it in the header |
| Revision 1.6 (16 November 1992) | the linked form was dropped, and the version number took the place of the two fields |

The version byte of revision 1.6 is 16 hex: the main number in the high four bits, the lesser one in the low four.

## What opens it

| Program | What it does |
|---|---|
| [BFNT Converter](https://github.com/jz5/BfntConverter) (Windows) | shows a file as one sheet of characters, and converts it from and to other picture formats |
| [master.lib](https://github.com/koizuka/master.lib) (DOS, PC-98) | a library for games; loads fonts, and pictures with 16 colours |
| [Picture Fan](https://iooiau.net/picturefan/help/formats.html) (Windows, closed) | reads files with 1 to 8 bits per pixel; the characters are set side by side |
| [bfv](https://www.vector.co.jp/soft/dos/writing/se004566.html) by 秋山 光弘 (DOS, PC-98, 1993) | shows a file, also the linked form of revision 1.5 |
| [BFBMP](https://www.vector.co.jp/soft/dos/art/se029528.html) (DOS) | turned files with 2 to 16 colours into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [bfnt16.doc](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/doc/bfnt16.doc), the author's description, revision 1.6, in Japanese. The author gives up all rights in the format and in the text.
- [BfntDecoderCore.cs](https://github.com/jz5/BfntConverter/blob/2f87c9c57e299c8fd15760a6088c6a3b6a982907/Pronama.ImageSharp.Formats.Bfnt/BfntDecoderCore.cs), BFNT Converter's reader, which follows that description
- [super.inc](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/super.inc), [bfthdran.asm](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/bfthdran.asm), [bftpalst.asm](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/bftpalst.asm) and [bftentry.asm](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/bftentry.asm), master.lib's reader for 16 colours

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [NEC PC-98 Z's Staff Kid98](../n/nec-pc-98-z-s-staff-kid98.md): a paint program's pictures for the same computers

## Technical specification

Numbers of 2 bytes have the low byte first. The parts follow each other without gaps: header, extra headers, colours, pixels.

**Header**, 32 bytes:

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 5 | `BFNT`, 1A hex |
| 5 | 1 | highest bit: 1 if there is a colour table; other bits: bits per pixel, less one |
| 6 | 1 | version |
| 7 | 1 | 0 |
| 8 | 2 | width of a character in pixels |
| 10 | 2 | height of a character in pixels |
| 12 | 2 | code of the first character |
| 14 | 2 | code of the last character |
| 16 | 8 | name of the font: letters, digits and `_`, filled up with spaces; all 0 if there is none |
| 24 | 4 | time, in seconds since the start of 1970 (Greenwich) |
| 28 | 2 | size of all extra headers together; 0 if there are none |
| 30 | 2 | size of the first extra header |

The number of characters is the last code less the first code, plus one.

**Extra headers.** Each one is a kind byte, its contents, and 2 bytes with the size of the next extra header; 0 ends the list. A size counts the whole of the extra header, from the kind byte to the end of its 2 size bytes. So the contents are 3 bytes shorter than the size.

| Kind (hex) | Contents |
|---|---|
| 00 | a longer name for the font |
| 03 | the maker |
| 10 | a colour that is see-through: its number in 3 bytes, highest byte first. For several colours this header is repeated |
| 3F | a comment |
| 80 and up | private to some tool |

Programs should keep the kinds they do not know.

**Colours.** Three bytes for each colour in the order blue, red, green. There are as many colours as the bits per pixel allow. A computer with only 4 bits for each part puts them in the high four bits.

**Pixels.** The characters follow in the order of their codes. Each goes from left to right and from the top down:

| Bits per pixel | How they are stored |
|---|---|
| 1 | 8 pixels in a byte, the leftmost in the highest bit |
| 2 | 4 pixels in a byte, the leftmost in the two highest bits |
| 3, 4 | 2 pixels in a byte, the left one in the high four bits |
| 5 to 8 | 1 byte |
| 9 to 16 | 2 bytes |
| 17 to 24 | 3 bytes |

Bits that are not needed are the high ones, and are 0. With 2 or 3 bytes the high byte comes first, unlike the numbers in the header.

The description does not say whether a row must end at a full byte when the width does not fill one. BFNT Converter goes straight on with the next row. master.lib only handles widths that are a multiple of 8.

## Open questions and notes

- The description says that the bytes of the time are "not swapped", which would mean the high byte first. BFNT Converter reads it low byte first. master.lib does not use the time.
- The colour count for 17 bits is printed as 131,027 in the description; 131,072 must be meant.
- The description's own example gives a longer font name the kind 3D hex. Its list says 00.
- Without a colour table, BFNT Converter shows shades of grey. This is its own choice.
- Not known: files made with the linked form of revision 1.5. The author says that hardly any were passed around.

## Sources

- Date: [bfnt16.doc](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/doc/bfnt16.doc)
- [master.man](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/doc/master.man), master.lib's manual
- [BfntDecoderCore.cs](https://github.com/jz5/BfntConverter/blob/2f87c9c57e299c8fd15760a6088c6a3b6a982907/Pronama.ImageSharp.Formats.Bfnt/BfntDecoderCore.cs)
- [super.inc](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/super.inc)
- [bfthdran.asm](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/bfthdran.asm)
- [bftpalst.asm](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/bftpalst.asm)
- [bftentry.asm](https://github.com/koizuka/master.lib/blob/c4a5e54116656681fc9449a363528dcf5a60ef05/src/bftentry.asm)
