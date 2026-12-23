---
id: laughing-dog-screen-maker-com-file
name: "Laughing Dog Screen Maker COM file"
also_known_as: []
kinds: ["text or character art"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1992"
date_basis: "sourced"
registry_ids:
  just_solve: "Laughing Dog Screen Maker COM file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["laughingDogCOM"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Laughing Dog Screen Maker COM file

Laughing Dog Screen Maker COM file is one of the formats that Laughing Dog Screen Maker (a text mode screen editor for DOS) can save to. See [Laughing Dog Screen Maker](../l/laughing-dog-screen-maker.md) for more information about the software.

The COM file format is in the form of a [DOS COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file which, when executed, displays its contents in a simple viewer.

## How to recognise it

A COM file contains no distinctive strings. The first 28 bytes might always be the same. The first 16 are:

 06 b4 0f cd 10 3c 07 74 06 b8 00 b8 eb 04 90 b8

If the screen size is the usual 80x25, the file is exactly 4091 bytes in size.

All known software versions seem to produce identical files.

Names other tools give it: `Laughing Dog COM`, `16bit DOS Laughing Dog Screen Maker Command`, `deark: ldog_com`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: text screens; unknown variants refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Laughing Dog Screen Maker: Refer to [Laughing Dog Screen Maker](../l/laughing-dog-screen-maker.md).
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [GBUILDER.ZIP](http://cd.textfiles.com/psl/pslv2nv01/DOS/GAMES/GBUILDER.ZIP) → *.COM
- [MAILRUN.ZIP](http://cd.textfiles.com/nopv16/008A/MAILRUN.ZIP) → *.com
- [KISS.ZIP](http://cd.textfiles.com/eagleeye/SOUND/KISS.ZIP) → *.COM
- [dexvert samples: laughingDogCOM](https://sembiance.com/fileFormatSamples/image/laughingDogCOM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

To save to COM file format, start by selecting "Generate Source Code/Export" from the main menu.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker_COM_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Laughing_Dog_Screen_Maker_COM_file), CC0
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
