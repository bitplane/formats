---
id: laughing-dog-screen-maker-com-file
name: "Laughing Dog Screen Maker COM file"
also_known_as: []
kinds: ["text or character art"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: ["Jeff Sloan", "Yardbird Software"]
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Laughing Dog Screen Maker COM file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["laughingDogCOM"]
opened_by: "open tool"
status: researched
needs: []
---

# Laughing Dog Screen Maker COM file

A text screen that is also a DOS program, made by [Laughing Dog Screen Maker](../l/laughing-dog-screen-maker.md), a text screen editor for DOS. Running the `.com` file shows the screen.

## How to recognise it

A COM file contains no distinctive strings. The first 28 bytes might always be the same. The first 16 are:

 06 b4 0f cd 10 3c 07 74 06 b8 00 b8 eb 04 90 b8

If the screen size is the usual 80x25, the file is exactly 4091 bytes in size.

All known software versions seem to produce identical files.

Names other tools give it: `Laughing Dog COM`, `16bit DOS Laughing Dog Screen Maker Command`, `deark: ldog_com`.

## Versions and variants

All known versions of the program seem to write the same file, according to the ArchiveTeam wiki.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: text screens; unknown variants refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No document was found. The layout comes from [deark's source](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c).

## Samples

- [GBUILDER.ZIP](http://cd.textfiles.com/psl/pslv2nv01/DOS/GAMES/GBUILDER.ZIP) → *.COM
- [MAILRUN.ZIP](http://cd.textfiles.com/nopv16/008A/MAILRUN.ZIP) → *.com
- [KISS.ZIP](http://cd.textfiles.com/eagleeye/SOUND/KISS.ZIP) → *.COM
- [dexvert samples: laughingDogCOM](https://sembiance.com/fileFormatSamples/image/laughingDogCOM/)

## Original software

See [Laughing Dog Screen Maker](../l/laughing-dog-screen-maker.md). To write this kind of file, choose "Generate Source Code/Export" in the main menu.

## Related formats

- [Laughing Dog Screen Maker](../l/laughing-dog-screen-maker.md): the program's own file

## Technical specification

From deark:

| Offset | Size | Field |
|---|---|---|
| 0 | 16 | `06 B4 0F CD 10 3C 07 74 06 B8 00 B8 EB 04 90 B8` |
| 23 | 2 | address of the screen data; subtract 256 for the place in the file |
| 66 | 1 | rows |
| 68 | 1 | columns |

The data is the usual PC text screen: a character byte and a colour byte for each place, not compressed. A screen of 80 × 25 makes a file of 4,091 bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker_COM_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker_COM_file), CC0
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
