---
id: ez-art-professional
name: "EZ-Art Professional"
also_known_as: []
kinds: ["raster"]
extensions: ["eza"]
mime_types: []
platforms: ["Atari ST/STE"]
developers: []
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "EZ-Art Professional"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eza"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# EZ-Art Professional

EZ-Art Professional is a graphics program for the Atari line of computers. It was published by Floppyshop in 1994.

EZ-Art Professional was derived from [EZ-Art](../e/ez-art.md), by Richard Stockdale, who is presumably the "/RS" in the copyright message.

## How to recognise it

EZA files begin with ASCII signature "`EZ`".

(Caution: This is not the only .EZA format that starts this way. There's also [this one](https://discmaster.textfiles.com/browse/36337/Game.EXE_12_2005_DVD.iso/Demos/Action/Nevsky%20Titbit/nt_demo.exe/%7Bapp%7D/pers/monsters/10_Robot/Anima), which starts with "`EZA_2.0`".)

The byte at offset 2 (the high byte of the height) is `00`, `01`, or `02`.

Names other tools give it: `EZ-Art Professional bitmap`, `deark: eza`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: header EZ, packed 16 colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- EZ-Art Professional demo: <https://discmaster.textfiles.com/browse/21225/Floppyshop%20-%20DTP/Floppyshop%20-%20DTP.iso/_floppys.hop/_ezapro_.d>
- [deark](https://entropymine.com/deark/)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)

## Documentation

- [EZ-Art Professional file format](https://temlib.org/AtariForumWiki/index.php/EZ-Art_Professional_file_format) (may be misleading)

### More links

- [Picture of Commercial Release](https://www.picclickimg.com/d/l400/pict/153105020028_/Atari-Software-EZ-Art-Professional-from-Floppyshop-complete-with.jpg)

## Samples

- <https://discmaster.textfiles.com/browse/21225/Floppyshop%20-%20DTP/Floppyshop%20-%20DTP.iso/pictures/eza>
- [dexvert samples: eza](https://sembiance.com/fileFormatSamples/image/eza/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

The image width is always 320 pixels, and is not stored in the file. The height is variable, and is stored at offset 2. The height is probably always between 200 and 640, based on the behavior of the demo. Most common is 200.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/EZ-Art_Professional>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EZ-Art_Professional), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 252
- [dexvert: `src/format/image/eza.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/eza.js)
- [recoil: `recoil.fu` line 12956](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12956)
