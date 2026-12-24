---
id: the-newsroom
name: "The Newsroom"
also_known_as: []
kinds: ["raster"]
extensions: ["nsr", "ph", "bn"]
mime_types: []
platforms: ["Apple II", "DOS", "Commodore 64", "Atari 8-bit"]
developers: ["Springboard Software"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "The Newsroom"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# The Newsroom

Black and white pictures from The Newsroom, a program by Springboard for making newsletters.

## How to recognise it

A photo or banner on the C64 begins `00 A0`. The two bytes before the pixels are `00 FF` if no clip art was used. With clip art, the ASCII text `NEWSROOM` stands in the header; the ArchiveTeam wiki has it at offset 23.

On the Atari the file begins `FF FF 00 A0`, and the header has 4 bytes more in front.

The kind of file is told by the start of its name.

## Versions and variants

| Name begins | What it holds |
|---|---|
| `PH` | a photo: one picture |
| `BN` | a banner: the wide picture at the top of a page |
| `PN` | a panel: text and the names of its photos |
| `PG` | a page: which panel goes where |

These are the names on the Atari, from Antic; on the Apple II and the C64 a point follows (`PH.`). PNGCrushCS takes `.ph` and `.bn` as endings and calls `.nsr` a panel, but it reads all three as a picture.

| Computer | What is different | Source |
|---|---|---|
| Commodore 64 | load address, then the length | GoDot, Old Vintage Computing Research |
| Atari 8-bit | `FF FF`, start and end address, then the length | Antic |
| Apple II, DOS | not described in the sources found | |

## What opens it

| Program | What it does |
|---|---|
| GoDot | loads photos and banners on a C64 |
| Newsroom Converter | a BASIC program printed in Antic for the Atari: turns photos into Graphics 8 screens and back |
| The Ultimate Graphics File Converter | a BASIC program printed in ANALOG for the Atari: reads and writes the clip art disks, and has a second program for photos and banners |
| PNGCrushCS | reads and writes files without clip art; its layout comes from XnView's reader |
| XnView | named in its format list, depth unknown |

This comes from the tools' own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Rest7 Online Image Converter](https://web.archive.org/web/20151120235307/http://imageconverter.rest7.com/) (archived copy)

## Documentation

- [Old Vintage Computing Research: Printing real headline news on the Commodore 64](https://oldvcr.blogspot.com/2023/03/printing-real-headline-news-on.html): panels, photos and a banner of the C64 with dumps, and the protocol of the program's Wire Service
- [GoDot: Newsroom loader](https://www.godot64.de/german/l_newsroom.htm): the header of photos and banners on the C64 (in German)
- [GoDot: `loaders/l_Newsroom.a`](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_Newsroom.a): the source of that loader
- [Antic, December 1988: Newsroom Converter](https://atarimagazines.com/v7n8/newsroom.php): the header of a photo on the Atari, with a program
- [ANALOG 72, May 1989: The Ultimate Graphics File Converter](https://atarimagazines.com/analog/issue72/file_converter.php): the clip art disks of the Atari and their packing, with a program
- [newcon.doc](ftp://ftp.uni-potsdam.de/pub/systems/atari/8bit/Cislib_b/newcon.doc): named by the ArchiveTeam wiki, which isn't sure that it is about this format (not checked)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [The Print Shop](../t/the-print-shop.md) and [PrintMaster](../p/printmaster.md): programs of the same years with their own clip art
- [CoCo Newsroom clip art](../c/coco-newsroom-art.md): the pictures of the version for the Tandy Color Computer

## Technical specification

All pictures are black and white, one bit for each pixel. The leftmost pixel is in the highest bit; **0 is black and 1 is white**. Numbers of 2 bytes have the low byte first.

### Photos and banners

| C64 | Atari | Size | Content |
|---|---|---|---|
| | 0 | 2 | `FF FF`, the mark of an Atari binary file |
| 0 | 2 | 2 | load address, `$A000` |
| | 4 | 2 | end address |
| 2 | 6 | 2 | length of the pixels in bytes |
| 4 | 8 | 1 | top row |
| 5 | 9 | 1 | bottom row, at most 167 |
| 6 | 10 | 1 | left column plus 8 |
| 7 | 11 | 1 | right column plus 8 |
| 8 | 12 | 1 | number of clips from a clip art disk |
| 9 | 13 | changing | only if there are clips: their data |
| next | next | 1 | `FF` |
| next | next | changing | the pixels |

Both edges belong to the picture, so it has bottom − top + 1 rows and right − left + 1 columns. A row has as many whole bytes as it needs. The rows aren't packed and follow each other from top to bottom, and not in the cells of 8 × 8 pixels that are usual on the C64. For example, `14 A7 08 EE` is 148 rows of 231 pixels, 29 bytes each, together 4,292 bytes.

The data of the clips tells which disk and which picture each came from. A banner printed by Old Vintage Computing Research has one clip and 45 bytes at this place, among them the text `CLIP ART VOL 1` and `NEWSROOM`. The sources don't agree on the length: see the notes.

### Panels on the C64

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | load address |
| 2 | 2 | length of the text, with its last byte |
| 4 | 2 | the two fonts of the panel, a small and a large one; `01 01` is sans serif for both |
| 6 | 2 | meaning not known |
| 8 | 1 | number of photos |
| 9 | 13 for each photo | 0, top, bottom, left and right (as in a photo), then the photo's name in 8 bytes, filled up with 0 |
| next | changing | the text |

The text is ASCII. Letters in the large font have the highest bit set. `0D` ends a line that doesn't wrap by itself, or `8D` in the large font. `7F` ends the text.

### Clip art disks on the Atari

These disks have no files, only sectors of 128 bytes, about 1,000 of them. Sector 1 starts with the name of the disk; the names of the groups follow in ASCII, each ended by a 0 byte. From sector 13 there is a table with 3 bytes for each picture: the sector, low byte first, and the place inside it. `FF FF` stands between two groups.

A picture begins with 4 bytes: top row, bottom row, left column and right column, the columns again plus 8. The packed pixels follow:

- a byte other than 0 stands for itself
- 0 is followed by a count and a value, and the value is repeated that many times; so a single 0 byte is written `00 01 00`

The bytes go down the first column of bytes, then down the next.

## Open questions and notes

- The clip data of a photo: GoDot's page gives 12 bytes for each clip and 15 more. Its loader skips 13 for each and 16 more before it expects `FF`, which makes 29 for one clip. The banner shown by Old Vintage Computing Research has 45 with one clip. The place of the `FF` can also be worked out from the end of the file, as the length of the pixels is known.
- ANALOG says that the header ends with 255 and then 0. The other sources, and the dumps, have the 0 first.
- PNGCrushCS takes bottom − top as the height, one row less than the others, and rounds both sizes up to a multiple of 8. Pictures whose height isn't a multiple of 8 can then need more bytes than the file has. It refuses files with clip art.
- GoDot's page gives 232 × 80 pixels for a banner. The one shown by Old Vintage Computing Research goes from 8 to 247, which is 240 × 80.
- ANALOG doesn't say whether 1 is black or white on the clip art disks. Its example picture has zeros around the drawing, which is the other way round from photos.
- The part on panels with photos comes from panels with one photo. How several are stored wasn't tried.

## Sources

- Date: [Old Vintage Computing Research](https://oldvcr.blogspot.com/2023/03/printing-real-headline-news-on.html): 1984 on the Apple II, later that year for the IBM PC, 1985 for the C64, 1988 for the Atari
- [ArchiveTeam wiki: The Newsroom](https://fileformats.archiveteam.org/wiki/The_Newsroom)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/NewsRoom`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/NewsRoom)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 296
- [GoDot: Newsroom loader](https://www.godot64.de/german/l_newsroom.htm)
- [GoDot: `loaders/l_Newsroom.a`](https://github.com/godot64/GoDot/blob/d08cc20e79235b5d9b0e6bc75cb73772e9ce5a80/loaders/l_Newsroom.a)
- [Antic, December 1988: Newsroom Converter](https://atarimagazines.com/v7n8/newsroom.php)
- [ANALOG 72, May 1989: The Ultimate Graphics File Converter](https://atarimagazines.com/analog/issue72/file_converter.php)
