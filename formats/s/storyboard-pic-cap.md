---
id: storyboard-pic-cap
name: "Storyboard PIC/CAP"
also_known_as: ["Storyboard text maker"]
kinds: ["raster", "text or character art"]
extensions: ["pic", "cap", "txm"]
mime_types: []
platforms: ["DOS"]
developers: ["IBM"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "Storyboard PIC/CAP"
  pronom: []
  wikidata: ["Q105850199"]
  loc: []
  dexvert: ["ibmStoryboardPic", "ibmStoryboardDocument"]
opened_by: "open tool"
status: researched
needs: []
---

# Storyboard PIC/CAP

Storyboard .PIC and .CAP are full-screen graphics formats associated with Storyboard, a line of presentation software by IBM.

There are at least three editions of Storyboard: PC Storyboard, Storyboard Plus, and Storyboard Live!.

PIC format is primarily associated with the Picture Maker component of Storyboard. PIC format can also be called Picture Maker PIC, or something like that.

A CAP file is created by the Picture Taker component of Storyboard.

Picture Maker can read PIC and CAP files. Some versions of Storyboard also include a SHOWPIC.EXE utility that can display them, and a PICTYPE.EXE utility that prints information about them.

## How to recognise it

Old format files start with ASCII "`EP_CAP`".

For new format, the following byte patterns may appear at the start of the file:

 ?? 84 c1 01 00 = 640x200 16-color mode
 ?? 84 c1 03 00 = 640x350 16-color mode
 ?? 84 c1 07 00 = 640x480 16-color mode
 ?? 84 c1 08 00 = 320x200 4-color mode
 ?? 85 c1 0a 00 = 320x200 256-color mode
 ?? 86 c1 0b 00 = 640x480 256-color mode

The first byte is observed to be either 0x00 or 0x54. Stricter identification, using the bytes at offsets 5 through 12, may be possible. It's not clear how flexible the format is.

Names other tools give it: `IBM Storyboard bitmap`, `IBM Storyboard screen Capture`, `deark: storyboard (Storyboard picture (new))`.

## Versions and variants

| Kind | Start | Written by |
|---|---|---|
| old | `EP_CAP` | PC Storyboard (1985); Storyboard Plus for text screens |
| new | `C1` at 2 | Storyboard Plus and Storyboard Live! |

From the wiki and Wikipedia.

### Text Maker files

A text screen from the Text Maker part of Storyboard, with the extension `.txm` or `.pic`, is a file of the old kind. It starts with `EP_CAP` and a zero byte (`45 50 5F 43 41 50 00`).

## What opens it

| Program | What it does |
|---|---|
| deark | reads most files of both kinds |
| storyboardLiveShowPic (run by dexvert, dos) | original program |
| imageAlchemy (run by dexvert, dos) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [IBM Storyboard 1.x at WinWorld](https://winworldpc.com/product/ibm-storyboard/1x)
- [IBM Storyboard Plus 1.x, at WinWorld](https://winworldpc.com/product/ibm-storyboard/plus-1x)
- [IBM Storyboard Live! 1.0, at Internet Archive](https://archive.org/details/ibm-storyboard-live-1.0-3.5)
- [IBM Storyboard Live 1.0, at WinWorld](https://winworldpc.com/product/ibm-storyboard/live-10)
- [IBM Storyboard Live 2.0, at WinWorld](https://winworldpc.com/product/ibm-storyboard/live-20)

### Text Maker files

| Program | What it does |
|---|---|
| deark | reads the old kind, under the extensions `.pic` and `.cap` |
| vibeExtract | AI-written decoder in dexvert; reads one text screen of 80x25 characters |

## Documentation

- [Notes on the layout](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt): AI-written, worked out from sample files
- [deark: `storyboard.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/storyboard.c): reads the same kind

## Samples

- [The World Of Computer Software](https://archive.org/details/the-world-of-computer-software) → SBL5.ZIP → DEMO*.TEM - New-format files for various screen modes
- [dexvert samples: ibmStoryboardPic](https://sembiance.com/fileFormatSamples/image/ibmStoryboardPic/)
- [dexvert samples: ibmStoryboardDocument](https://sembiance.com/fileFormatSamples/image/ibmStoryboardDocument/)

## Original software

- IBM Storyboard Plus, and Storyboard Live 1.0 and 2.0; DOS; full program
- IBM Storyboard Plus is on [WinWorld](https://winworldpc.com/product/ibm-storyboard/plus-1x)

## Related formats

- [Storyboard font](../s/storyboard-font.md): the letters of the same program

## Technical specification

Low byte first. In the old kind, runs start with a 16-bit number. Below 32768, that many bytes follow as they are. Above it, the next byte is repeated, and the count is the number minus 32768. A zero separates the letters of a text screen from their colours. From [deark: `modules/storyboard.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/storyboard.c).

What the ArchiveTeam wiki says:

The header of the old kind: a zero at 6, the screen mode at 7 (3 text, 4 four colours, 6 two colours), the bytes in a row at 11, the height at 13 and the size of the packed data at 15, 2 bytes each. The packed data starts at 17. The left pixel is in the highest bits. A text screen has 80 × 25 characters: all letters, the zero, and then all colours, with the background in the upper 4 bits.

In the new kind the width is at 5 and the height at 7. What most of the first 2048 bytes mean is not known. deark reads it like this and calls its support "highly experimental":

| Kind | Palette | Packed pixels from |
|---|---|---|
| 4 colours | background at 14 | 2048 |
| 16 colours | EGA numbers from 0 to 63 at 13 to 28 | 2048 |
| 320 × 200, 256 colours | at 128: 256 red, 256 green and 256 blue values from 0 to 63 | 1856 |
| 640 × 480, 256 colours | the same | 2816 |

| Code | Meaning |
|---|---|
| 00 | all the rest of the file is plain |
| 01 to 7F | so many plain bytes follow |
| 81 to FF | the next byte is repeated (code − 80) times |

The codes are hexadecimal. In the last kind some of them differ: 7F has a 2-byte count of plain bytes, FD a 2-byte and FE a 1-byte count of bytes to copy from the row above, and FF a 2-byte count and a byte to repeat.

Pictures with 4 or 16 colours are stored plane by plane, the lowest bit first. In a plane the bytes run down a column of 8 pixels, and the columns go from left to right. The numbers of the pixels don't fit the order of the palette. deark uses a table for each case that it found by trying.

### Format details

Whether there's any important distinction between PIC and CAP isn't clear, but there are definitely two distinct PIC/CAP file formats: An "old" format that starts with "`EP_CAP`", and a "new" format that has byte `0xc1` at offset 2.

An old format file contains either raster or character graphics. New format is apparently only for raster graphics.

Storyboard PC uses only old format. Storyboard Plus seems to use old format for text mode CAP files, and new format otherwise. Storyboard Live seems to use only new format.

### Text Maker files

80x25 characters. All the letters come first and then all the colours, packed as in the other files of the old kind. The size of the packed data is at 15.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Storyboard_PIC/CAP>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Storyboard_PIC/CAP), CC0
- [deark: `modules/storyboard.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/storyboard.c)
- [dexvert: `src/format/image/ibmStoryboardPic.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/ibmStoryboardPic.js)
- <https://en.wikipedia.org/wiki/IBM_Storyboard_Plus>
- [dexvert: `bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt)
- <https://winworldpc.com/product/ibm-storyboard/plus-1x>
- [dexvert: notes on Storyboard Text Maker](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/ibmStoryboardDocument/ibmStoryboardDocument.txt) (AI-written)
