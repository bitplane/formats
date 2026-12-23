---
id: thedraw-com-file
name: "TheDraw COM File"
also_known_as: []
kinds: ["text or character art"]
extensions: ["com"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "TheDraw COM File"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["theDrawCOM"]
opened_by: "open tool"
status: researched
needs: []
---

# TheDraw COM File

TheDraw COM File is a format for a character graphics screen, associated with the DOS software [TheDraw](../t/thedraw-save-file.md). The format was introduced in TheDraw v3.20 (1989-04).

It is in the form of a [DOS .COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file that, when executed, prints the graphics to the screen.

## How to recognise it

#### Identification - basic

Type 0 files start with bytes `eb 3d 90`, and have `00` at offset 6.

Type 1 files start with bytes `eb 18 90`, and have `01` at offset 6.

Type 2 files start with bytes `eb 3d 90`, and have `02` at offset 6.

Types 0 and 2 have the signature string "`TheDraw COM file Screen Save`" at offset 9, followed by byte `0x1a`.

Type 1 has the shorter string "`TheDraw COM file`" at offset 9, followed by `0x1a`.

See also [P-Screen COM Screen](../p/p-screen-com-screen.md), which looks a lot like type 0, except for the different signature string.

#### Identification - advanced

(For convenience, we include [P-Screen COM Screen](../p/p-screen-com-screen.md) here, as it may need to be distinguished from TheDraw COM.)

The strings near the start of the file were often edited, so are not ideal signatures. The 7 bytes at offset 2 are used for various purposes, and also may not be good for identification.

That leaves the two bytes at the beginning of the file ("BoF") -- a jump instruction -- and the viewer machine code that it jumps to. These parts of the file seem to be identical in all files of a given type. Here's a table of viewer code locations:

| Type | BoF | Viewer offs., size | Payload offs. |
|---|---|---|---|
| 0 | `eb 3d` | 63, 113 | 176 |
| 1 | `eb 18` | 26, 68 | 94 |
| 2 | `eb 3d` | 63, 177 | 240 |
| P-Screen | `eb 3d` | 63, 166 | 229 |

The following table is just one suggestion for signatures that could be used. It uses bytes starting with the instruction that contains the pointer to the payload data. (This pointer is different in all known versions, and it also ought to make false positives from unrelated COM files highly unlikely.)

| Type | Sig. offs. | Sig. bytes |
|---|---|---|
| 0 | 117 | `8d 36 b0 01 fc 57 8b 0e 05 01 80 3e` |
| 1 | 34 | `be 5e 01 8b 0e 04 01 fc bb 00 b0 3c` |
| 2 | 104 | `be f0 01 ba da 03 b3 09 8b 0e 04 01` |
| P-Screen | 117 | `be e5 01 fc 57 8b 0e 05 01 80 3e 03` |

Names other tools give it: `TheDraw COM screen save`, `deark: thedraw_com`.

## Versions and variants

There are types 0, 1 and 2; see above and below. TheDraw 3.20 of April 1989 had the first. Types 1 and 2 came with version 4.00.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: TheDraw and P-Screen kinds; unknown variants get a warning |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- TheDraw - Refer to [TheDraw Save File](../t/thedraw-save-file.md) (v3.20+)

(Or just execute the file in a DOS environment.)

## Documentation

- An overview of the decompression algorithm for type 2 is in the UNCRUNCH.PAS file included with TheDraw 4.x.

## Samples

- [TACT538.ZIP](http://cd.textfiles.com/pdos9606/GAMES/STRATEGY/TACT538.ZIP) - Most of the .COM files
- [S. A. T. Survival Kit](https://archive.org/details/s.-a.-t.-survival-kit) → MENU/{KIT.COM, SATS.COM} (type 1 files)
Examples of modified files:
- [SAVE____.ZIP](http://cd.textfiles.com/swsii/167/SAVE____.ZIP) → SCREEN*.COM
- [NU_ART.ZIP](http://cd.textfiles.com/nightowl/pdsi006/008A/NU_ART.ZIP) → PS.COM
- [DVFAX.ZIP](http://cd.textfiles.com/nightowl/nopv09/038A/DVFAX.ZIP) → *.COM
- [s_nws500.zip](http://cd.textfiles.com/pier/pier09/cdrom/004/s_nws500.zip) → *.COM
- [dexvert samples: theDrawCOM](https://sembiance.com/fileFormatSamples/image/theDrawCOM/)

## Original software

None recorded yet.

## Related formats

- [TheDraw Save File](../t/thedraw-save-file.md)
- [P-Screen COM Screen](../p/p-screen-com-screen.md): looks a lot like type 0

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

There are three "types" of the format, distinguished by the byte at offset 6 having value 0, 1, or 2.

Types 1 and 2 were introduced in version 4.00. TheDraw selects the type to use automatically. Type 1 is rare; it is used only if the image is incompressible.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/TheDraw_COM_File>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/TheDraw_COM_File), CC0
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
