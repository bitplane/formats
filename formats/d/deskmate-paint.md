---
id: deskmate-paint
name: "DeskMate Paint"
also_known_as: []
kinds: ["raster"]
extensions: ["pnt"]
mime_types: []
platforms: ["TRS-80/Tandy"]
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DeskMate Paint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["deskMatePaint"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# DeskMate Paint

Tandy DeskMate is a discontinued line of software consisting of an operating environment, and associated productivity software. Some versions of it include a bitmap graphics editor named Paint, which has a native .PNT file format.

The DeskMate versions named Personal DeskMate and Personal DeskMate 2 definitely used this format. It is not clear whether Professional DeskMate did. It is not clear whether there are versions for the Tandy Color Computer that did. As of DeskMate 3.00, Paint was no longer included, and instead there was a vector graphics editor named [Draw](https://fileformats.archiveteam.org/wiki/DeskMate_Draw).

Images can be compressed or not and use at most 16 colors per pixel.

## How to recognise it

Files begin with bytes `13 50 4e 54`.

Names other tools give it: `DeskMate Paint image`, `DeskMate Paint Alt`, `deark: deskmate_pnt`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| RECOIL | decodes the picture: plain or packed 312 by 176 in 16 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Personal Deskmate manual](ftp://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/pdm2man.zip)
- [Personal Deskmate 2 manual](ftp://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/pdmman.zip)
- [Timeline of MS-DOS-based DeskMate versions](http://toastytech.com/guis/pdm3.html)
- [DeskMate](https://en.wikipedia.org/wiki/DeskMate)

## Samples

- [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html) → [deskp.zip](ftp://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/deskp.zip)
- [dexvert samples: deskMatePaint](https://sembiance.com/fileFormatSamples/image/deskMatePaint/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DeskMate_Paint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DeskMate_Paint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 211
- [recoil: `recoil.fu` line 20607](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L20607)
