---
id: aciddraw-com-file
name: "ACiDDraw COM file"
also_known_as: []
kinds: ["text or character art"]
extensions: ["com"]
mime_types: []
platforms: []
developers: []
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "ACiDDraw COM file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aciddrawCOM"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# ACiDDraw COM file

ACiDDraw COM file is a format for [ANSI Art](../a/ansi-art.md)-style character graphics. It is associated with ACiDDraw, an ANSI Art editor for DOS.

It is in the form of a [DOS .COM](https://fileformats.archiveteam.org/wiki/DOS_executable_(.com)) file that, when executed, displays the graphics in a full-screen viewer.

## How to recognise it

Let B be the byte pattern:

 b8 03 00 cd 10 b4 01 b9 00 20 cd 10 e8 cb ff ba 
 ?? ?? 90 e8 e5 ff 3d 1b 01 75 03 e9 bd 00 3d 00
 ...

COM files made by v1.20-unregistered are observed to start with bytes `e9 9f 00 19 00`, and have B at offset 162. The text "`Created in an UNREGISTERED ACiDDRAW v1.2!`" appears at offset 6, though in many files, it's been modified.

COM files made by v1.25r start with `eb 42 90 19 00`, and have B at offset 68.
Text "`Created by ACiDDRAW v1.2`" appears at offset 6.

More generally, B appears at the target of the relative JMP instruction at the beginning of the file ([`eb xx`] or [`e9 xx xx`]).

Names other tools give it: `ACiDDraw COM`, `deark: aciddraw_com`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: text screens; unknown variants refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- ACiDDraw (write-only)
  - [ACiDDraw v1.20](http://cd.textfiles.com/simtel/stmsdos9709/disk1/DISC1/EDITOR/ADRAW120.ZIP) (a.k.a. v1.2) (1995-08-01)
  - [ACiDDraw v1.25r](https://www.sac.sk/download/utiltext/adraw125.zip) (1999-09-01)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [smr-02.zip](http://cd.textfiles.com/darkdomain/artpacks/2000/smr-02.zip) → RIOT_NFO.COM
- [flip-26.zip](http://cd.textfiles.com/darkdomain/artpacks/1996/flip-26.zip) → 7K-SL1.COM
- [echo0197.zip](http://cd.textfiles.com/darkdomain/artpacks/1997/echo0197.zip) → QUACKERS.COM
- [sik-08.zip](http://cd.textfiles.com/darkdomain/artpacks/1998/sik-08.zip) → RUSHHOUR.COM
- [dexvert samples: aciddrawCOM](https://sembiance.com/fileFormatSamples/image/aciddrawCOM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Discussion

There are apparently just two freely-distributable versions of ACiDDraw that support COM format: 1.20 and 1.25r. But, presumably, there is at least one registered edition of v1.20 that creates different files, and which hasn't been studied.

### Format details

Some files end with a [SAUCE](https://fileformats.archiveteam.org/wiki/SAUCE) record.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ACiDDraw_COM_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ACiDDraw_COM_file), CC0
- [deark: `modules/bintext.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/bintext.c)
