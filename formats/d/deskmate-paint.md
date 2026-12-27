---
id: deskmate-paint
name: "DeskMate Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["pnt"]
mime_types: []
platforms: ["Tandy 1000", "DOS"]
developers: ["Tandy"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DeskMate Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["deskMatePaint"]
opened_by: "open tool"
status: researched
needs: []
---

# DeskMate Paint

Tandy DeskMate is a discontinued line of software consisting of an operating environment, and associated productivity software. Some versions of it include a bitmap graphics editor named Paint, which has a native .PNT file format.

The DeskMate versions named Personal DeskMate and Personal DeskMate 2 definitely used this format. It is not clear whether Professional DeskMate did. It is not clear whether there are versions for the Tandy Color Computer that did. As of DeskMate 3.00, Paint was no longer included, and instead there was a vector graphics editor named [Draw](https://fileformats.archiveteam.org/wiki/DeskMate_Draw).

Images can be compressed or not and use at most 16 colors per pixel.

## How to recognise it

Files begin with bytes `13 50 4e 54`.

Names other tools give it: `DeskMate Paint image`, `DeskMate Paint Alt`, `deark: deskmate_pnt`.

## Versions and variants

| Program | Date | What changed | Source |
|---|---|---|---|
| Personal DeskMate | late 1986 | first version with Paint | [timeline](http://toastytech.com/guis/pdm3.html), ArchiveTeam wiki |
| Personal DeskMate 2 | late 1987 | full 16-colour "Canvas" screen | timeline |
| DeskMate 3 | 1988 | Paint replaced by Draw | timeline |

Files are plain or packed; both kinds have the same size of picture.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: plain and packed |
| RECOIL | decodes the picture: plain or packed 312 by 176 in 16 colours |
| Tom's Viewer | listed by the ArchiveTeam wiki; not checked |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [Personal DeskMate manual](ftp://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/pdmman.zip)
- [Personal DeskMate 2 manual](ftp://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/pdm2man.zip)
- [Timeline of MS-DOS-based DeskMate versions](http://toastytech.com/guis/pdm3.html)
- [DeskMate](https://en.wikipedia.org/wiki/DeskMate)
- [Personal DeskMate, quick reference card](https://archive.org/details/Personal_Deskmate_Quick_Reference_Card_19xx_Tandy) (Tandy), with the keys of Paint

## Samples

- [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html) → [deskp.zip](ftp://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/deskp.zip)
- [dexvert samples: deskMatePaint](https://sembiance.com/fileFormatSamples/image/deskMatePaint/)

## Original software

- Personal DeskMate 2 for the Tandy 1000, as `pdm2.zip` in the list of [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html); it needs the screen of a Tandy. The manuals of Personal DeskMate (`pdmman.zip`) and Personal DeskMate 2 (`pdm2man.zip`) are there too
- [DeskMate II for the Tandy 1000 SX](https://archive.org/details/desk-mate-ii-for-tandy-1000-sx) (1986). Whether it has Paint is not known

None of them was opened for this page.

## Related formats

- [DeskMate Draw](../d/deskmate-draw.md): vector format of the program that replaced Paint

## Technical specification

From deark: 22 bytes of header, then a picture of 312 by 176 pixels at 4 bits per pixel, two pixels to a byte, in the standard 16 PC colours. If the file is not exactly the size of a plain picture, the data is packed as pairs of bytes: a value and how many times to repeat it. There is no palette in the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DeskMate_Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DeskMate_Paint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 211
- [recoil: `recoil.fu` line 20607](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20607)
- [DeskMate timeline](http://toastytech.com/guis/pdm3.html)
- [deark: `modules/misc2.c` line 1822](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c#L1822)
