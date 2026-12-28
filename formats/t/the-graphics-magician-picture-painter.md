---
id: the-graphics-magician-picture-painter
name: "The Graphics Magician Picture Painter"
also_known_as: []
kinds: ["vector"]
extensions: ["spc"]
mime_types: []
platforms: ["Apple II", "Atari 8-bit", "Commodore 64", "DOS"]
developers: ["Penguin Software"]
first_released: "1982"
date_basis: "sourced"
registry_ids:
  just_solve: "The Graphics Magician Picture Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphicsMagicianPainter"]
opened_by: "open tool"
status: researched
needs: []
---

# The Graphics Magician Picture Painter

A picture stored as a list of drawing steps, from The Graphics Magician Picture Painter by Penguin Software. The program came out for the Apple II in 1982, and later for the Atari 8-bit computers, the Commodore 64 and the IBM PC.

## How to recognise it

No signature. In Atari files the first two bytes give the length of the file minus three, and the last byte is zero.

## Versions and variants

| Version | What is known |
|---|---|
| Apple II, 1982 and 1984 | the drawing commands, from a study of the 1984 program. That release also draws in double hi-res; how those pictures are stored wasn't looked into |
| Atari 8-bit | the whole file, from RECOIL |
| Commodore 64, IBM PC | nothing was found about their files |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the Atari 8-bit files; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graphics Magician Picture Painter disassembly](https://6502disassembly.com/a2-graphics-magician/), Andy McFadden, 2025: the drawing commands of the Apple II version, and links to the manuals
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19871), `DecodeAtari8Spc`: a reader of the Atari files
- [Manual of the Picture Painter](https://archive.org/details/TheGraphicsMagicianPicturePainterManual), 1984, for the Atari and the Commodore 64

## Samples

- [dexvert samples: graphicsMagicianPainter](https://sembiance.com/fileFormatSamples/image/graphicsMagicianPainter/)

## Original software

- [The Graphics Magician](https://archive.org/details/a2woz_The_Graphics_Magician_1982_Penguin_Software), 1982, Apple II, image of the original disk
- [The Graphics Magician, version 12.82](https://archive.org/details/a2_Graphics_Magician_The_v12.82_1982_Penguin_Software), 1982, Apple II
- [The Graphics Magician, version 9.84](https://archive.org/details/a2_Graphics_Magician_The_v9.84_1984_Penguin_Software), 1984, Apple II

The versions for the other computers were not found.

## Related formats

- [Comprehend picture file](../c/comprehend-picture.md): the pictures in adventure games of the same publisher, with much the same commands

## Technical specification

**Atari 8-bit**, from [RECOIL's `recoil.fu`, line 19871](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19871). The first two bytes are the length of the rest less one, low byte first. A list of steps follows. Each starts with a number:

| Number (hex) | Step | Bytes that follow |
|---|---|---|
| 10 | choose where text goes | x, y |
| 20 to 23 | choose the line colour, 0 to 3 | |
| 30, 50 | write a letter; the text place then moves 4 pixels to the right | letter |
| 40 to 47 | choose the brush, 0 to 7 | |
| 60 | choose the pattern | number, 0 to 70 |
| 70 | set the colours for some lines of the screen | first line, last line, 4 colours |
| 80 | move the pen | x, y |
| A0 | draw a line from the pen to this place, and leave the pen there | x, y |
| C0 | paint with the brush | x, y |
| E0 | fill an area | x, y |
| 00 | end | |

The picture has 160×192 pixels in four colours. The line numbers of step 70 count pairs of rows, 0 to 95. Lines without colours of their own get `00`, `15`, `95` and `36`. The brushes are 8 pixels wide and 16 high, and x and y give the top left corner. A pattern repeats every four pixels and every two rows. Filling isn't a full flood fill: it goes up from the place to the first drawn pixel, then works down row by row, each time from side to side. The shapes of the brushes and the patterns are in the program, not in the file; RECOIL has a copy.

**Apple II**, from Andy McFadden's page. The high half of the first byte is the command and the low half can hold a value:

| First byte (hex) | Command | Bytes that follow |
|---|---|---|
| 0x | end | |
| 1x | choose where text goes | x, y |
| 2x | line colour 0 to 7, in the low half | |
| 3x | write a letter by turning the pixels under it round (XOR) | letter |
| 4x | brush 0 to 7, in the low half | |
| 5x | write a letter in the chosen pattern | letter |
| 6x | choose the pattern | number, 0 to 107 |
| 8x | start of a line | x, y |
| Ax | draw a line to | x, y |
| Cx | paint with the brush | x, y |
| Ex | fill from this place | x, y |

7, 9, B, D and F aren't used. The screen has 280×192 pixels. As x can be more than 255, its high part is in the low half of the command byte. A brush has 14×16 pixels, and x and y give its top left corner. An "object" is a picture that begins with a line start without use; the program draws it at any place without clearing the screen.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Graphics Magician Picture Painter disassembly](https://6502disassembly.com/a2-graphics-magician/)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/The_Graphics_Magician_Picture_Painter), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (DecodeAtari8Spc)
- <https://en.wikipedia.org/wiki/Penguin_Software>
- [Graphics Magician Picture Painter disassembly](https://6502disassembly.com/a2-graphics-magician/)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19871)
