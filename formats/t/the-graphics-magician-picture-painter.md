---
id: the-graphics-magician-picture-painter
name: "The Graphics Magician Picture Painter"
also_known_as: []
kinds: ["vector"]
extensions: ["spc"]
mime_types: []
platforms: ["Atari 8-bit", "Apple II"]
developers: ["Penguin Software"]
first_released: "1983"
date_basis: "sourced"
registry_ids:
  just_solve: "The Graphics Magician Picture Painter"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphicsMagicianPainter"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# The Graphics Magician Picture Painter

A picture stored as a list of drawing steps, from The Graphics Magician Picture Painter by Penguin Software. The program ran on the Atari 8-bit computers and the Apple II.

## How to recognise it

No signature. The first two bytes give the length of the file minus three, and the last byte is zero.

## Versions and variants

RECOIL reads the files of the Atari 8-bit version only. The Apple II files were not looked into.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads the Atari 8-bit files; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The layout comes from RECOIL.

## Samples

- [dexvert samples: graphicsMagicianPainter](https://sembiance.com/fileFormatSamples/image/graphicsMagicianPainter/)

## Original software

None recorded yet.

## Related formats

- [Comprehend picture file](../c/comprehend-picture.md): the pictures in adventure games of the same publisher, with much the same commands

## Technical specification

Low byte first. After the length comes a list of steps. Each starts with a number:

| Number (hex) | Step |
|---|---|
| 10 | choose where text goes |
| 20 to 23 | choose the line colour |
| 30, 50 | write a letter |
| 40 to 47 | choose the brush |
| 60 | choose the pattern |
| 70 | set the colours for some lines of the screen |
| 80 | move the pen |
| A0 | draw a line |
| C0 | paint with the brush |
| E0 | fill an area |
| 00 | end |

The picture has 160x192 pixels in four colours. From [RECOIL's `recoil.fu`, line 19871](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19871).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/The_Graphics_Magician_Picture_Painter>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/The_Graphics_Magician_Picture_Painter), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (DecodeAtari8Spc)
- <https://en.wikipedia.org/wiki/Penguin_Software>
