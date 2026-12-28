---
id: macromedia-director-movie
name: "Director movie"
also_known_as: ["Macromedia Director movie", "MacroMind Director movie", "Adobe Director movie", "Shockwave (Director)", "VideoWorks movie"]
kinds: ["animation", "document, catalogue or container"]
extensions: ["dir", "dxr", "dcr", "cst", "cxt", "cct"]
mime_types: ["application/x-director"]
platforms: ["Classic Mac OS", "Windows"]
developers: ["MacroMind", "Macromedia", "Adobe"]
first_released: "1987"
date_basis: "sourced: [Wikipedia](https://en.wikipedia.org/wiki/Adobe_Director), for Director 1.0"
registry_ids:
  just_solve: "Shockwave (Director)"
  pronom: ["x-fmt/341", "fmt/317", "fmt/486"]
  wikidata: []
  loc: []
  dexvert: ["macromediaDirector", "macroMindProjector"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Director movie

Films and interactive programs made in Director, the authoring program behind many CD-ROMs of the 1990s. A film holds pictures, drawings, sounds and texts ("cast members"), a score that places them in time, and scripts in the language Lingo. Packed for the web, the same films were called Shockwave.

## How to recognise it

Films of Director 4 and later begin like this:

| Offset | Big-endian file | Little-endian file |
|---|---|---|
| 0 | `RIFX` | `XFIR` |
| 4 | size of the rest, 4 bytes | the same |
| 8 | a type from the table below | the same, written backwards |

| Type | Written backwards | File |
|---|---|---|
| `MV93` | `39VM` | film (`.dir`), protected film (`.dxr`), sometimes a cast (`.cxt`) |
| `MC95` | `59CM` | cast (`.cst`), protected cast (`.cxt`) |
| `FGDM` | `MDGF` | packed film for the web (`.dcr`) |
| `FGDC` | `CDGF` | packed cast for the web (`.cct`) |
| `APPL` | `LPPA` | the part of a player program ("projector") that holds the film |

In the first two, `imap` follows at offset 12, in the packed ones `Fver`. The Macintosh wrote `RIFX`, Windows `XFIR`.

Older films, of Director 3 and partly of 4, are Macintosh files whose data are all in the resource fork, with the file type `VWMD` and the creator `MMDR`. VideoWorks used the file type `VWSC` and the creator `MMVW`. Without their resource fork such files are empty.

## Versions and variants

| Extension | Meaning |
|---|---|
| `.dir` | film that can be edited |
| `.dxr` | protected film, without the text of its scripts |
| `.dcr` | Shockwave film, packed |
| `.cst`, `.cxt`, `.cct` | the same three for a cast that is shared by several films |

The number in `imap` tells the version of Director:

| Number | Director |
|---|---|
| 0 | 4.0 |
| 0x4C1 | 5.0 |
| 0x4C7 | 6.0 |
| 0x708 | 8.5 |
| 0x742 | 10.0 |

From the comments in ScummVM's source.

## What opens it

| Program | What it does |
|---|---|
| [ProjectorRays](https://github.com/ProjectorRays/ProjectorRays) | turns protected and packed films and casts back into ones that can be edited, with the text of the scripts |
| [DirectorCastRipper](https://github.com/n0samu/DirectorCastRipper) | takes out pictures (PNG, BMP), sounds (WAV), Flash films, 3D scenes and texts |
| [ScummVM](https://github.com/scummvm/scummvm/blob/38bb05e42f218e982e31b32fbdf22be57fd86a73/engines/director/archive.cpp) | plays some games that were made with Director |
| [drxtract](https://github.com/System25/drxtract) | takes data out of `.dri` and `.drx` files of Director 5 |
| [D4Player](https://github.com/renaldobf/D4Player) | player for films of Director 4 |
| [dirry](https://github.com/markhughes/dirry) | tool for Director and Shockwave files; dexvert's author couldn't get anything out of it |
| [dexvert's `macroMindProjector.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/macroMindProjector/macroMindProjector.py) | takes the contents out of films of Director 3 and 4 with a resource fork; its text says that it was written with an AI program |

This comes from the tools' own source or documentation. No files have been opened to test them.

## Documentation

- [More Director Movie File Unofficial Documentation](https://docs.google.com/document/d/1jDBXE4Wv1AEga-o1Wi8xtlNZY4K2fHxW2Xs8RgARrqk/edit) by Anthony Kleine: the chunks of `.dir`, `.dxr`, `.cst` and `.cxt` one by one, for Director 8.5, with a short look at the packed files
- [Team Earthquake Guide](https://docs.google.com/document/d/18FMRZ0EvR2uF9rKTtvt-TXyIMFIBVg13bUhmV3_iHD0/edit), by the same group: extensions, file types and names of the chunks. It calls its own outline of the file wrong and out of date
- [ScummVM, `archive.cpp`](https://github.com/scummvm/scummvm/blob/38bb05e42f218e982e31b32fbdf22be57fd86a73/engines/director/archive.cpp), class `RIFXArchive`: the container, plain and packed
- [reverseShockwave: `.dir`](https://web.archive.org/web/2021/https://sites.google.com/site/reverseshockwave/home/dir-format) and [`.dcr`](https://web.archive.org/web/2021/https://sites.google.com/site/reverseshockwave/home/dcr-format)
- [Shockwave (Director)](https://fileformats.archiveteam.org/wiki/Shockwave_(Director)), Just Solve the File Format Problem, with more links
- [dexvert, `macroMindProjector.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/macroMindProjector/macroMindProjector.txt): films of Director 3 and 4 with a resource fork; the text says that an AI program wrote it
- [A Tour of the Adobe Director File Format](https://nosamu.medium.com/a-tour-of-the-adobe-director-file-format-e375d1e063c0) (not checked: the site refuses automated readers)
- [`shockwave.bms`](http://aluigi.org/papers/bms/shockwave.bms), a script for QuickBMS (not checked: the site refuses automated readers)
- [Thread on Shockwave files](https://web.archive.org/web/20220310020731/https://zenhax.com/viewtopic.php?t=252) at ZenHAX (not opened)

## Samples

- dexvert's samples, films with a data fork: [`act03.dir`](https://sembiance.com/fileFormatSamples/archive/macromediaDirector/act03.dir) (37,064 bytes), [`shared.dxr`](https://sembiance.com/fileFormatSamples/archive/macromediaDirector/shared.dxr) (172,256 bytes), [`cover.dcr`](https://sembiance.com/fileFormatSamples/archive/macromediaDirector/cover.dcr) (2,332,807 bytes), [`behavior.cst`](https://sembiance.com/fileFormatSamples/archive/macromediaDirector/behavior.cst) (117,274 bytes) and [`LNCHCAST.cxt`](https://sembiance.com/fileFormatSamples/archive/macromediaDirector/LNCHCAST.cxt) (96,516 bytes)
- dexvert's samples, older films with a resource fork: [`02cont.dir`](https://sembiance.com/fileFormatSamples/archive/macroMindProjector/02cont.dir) (345,984 bytes) and [`IPL`](https://sembiance.com/fileFormatSamples/archive/macroMindProjector/IPL) (36,608 bytes)
- 105 films on the CD-ROM of Director 4.0 for Windows (1994), for example [`CURSRMAD.DIR`](https://archive.org/download/macromedia_directorv40_zdrwwca/Macromedia%20Director%20v4.0%20%28ZDRWWCD-A%29%28Macromedia%2C%20Inc.%29%281994%29.iso/COOLSTUF%2FMORLINGO%2FCURSRMAD%2FCURSRMAD.DIR) (5,300 bytes), [`SCRPTEST.DIR`](https://archive.org/download/macromedia_directorv40_zdrwwca/Macromedia%20Director%20v4.0%20%28ZDRWWCD-A%29%28Macromedia%2C%20Inc.%29%281994%29.iso/COOLSTUF%2FMORLINGO%2FSCRPTEST%2FSCRPTEST.DIR) (4,398 bytes) and [`TOUR.DIR`](https://archive.org/download/macromedia_directorv40_zdrwwca/Macromedia%20Director%20v4.0%20%28ZDRWWCD-A%29%28Macromedia%2C%20Inc.%29%281994%29.iso/DIRECTOR%2FSAMPLMOV%2FTOUR%2FTOUR.DIR) (3,306,194 bytes)
- 86 `.dir`, 10 `.dxr` and 9 `.cst` files on the CD-ROM of Director 5.0 (1996), for example [`LEARN.DIR`](https://archive.org/download/macromedia_directorv50_zdrw50cd/Macromedia%20Director%20v5.0%20%28ZDRW50CD%29%28Macromedia%2C%20Inc.%29%281996%29.iso/LEARNING%2FLINGOEXP%2FKIOSK%2FLEARN.DIR) (728,526 bytes) and [`ANIMATE.DXR`](https://archive.org/download/macromedia_directorv50_zdrw50cd/Macromedia%20Director%20v5.0%20%28ZDRW50CD%29%28Macromedia%2C%20Inc.%29%281996%29.iso/ACCESS%2FLABZ%2FANIMATE.DXR) (1,983,440 bytes)

## Original software

- [VideoWorks](https://archive.org/details/mmvworks) by MacroMind, for the Macintosh, 1985: the program before Director
- Director 4.0, 1994: [for the Macintosh](https://archive.org/details/macromediadirector40mac), ten floppy disks; [for Windows](https://archive.org/details/macromedia_directorv40_zdrwwca), a CD-ROM; [another copy](https://archive.org/details/director-4)
- [Director 5.0](https://archive.org/details/macromedia_directorv50_zdrw50cd), CD-ROM, 1996
- [Director 6](https://archive.org/details/macromedia-director-6), CD-ROM
- [Director 7](https://archive.org/details/Director7_201807), CD-ROM
- [Director 8.5](https://archive.org/details/macromediadirector85), installer
- [Director MX, trial version](https://archive.org/details/director_mx_trial)
- [Director MX 2004](https://archive.org/details/DirectorMX), installer with Macromedia's three manuals as PDF; [another copy](https://archive.org/details/director-mx-2004), a disc image

None of them was opened for this page.

## Related formats

- [Multimedia Movie (RIFF RMMP)](../m/multimedia-movie-mmm.md): films for Windows 3, converted from Director
- [Macromedia Action! presentation](../m/macromedia-action.md): another program of the same maker; files of version 3.0 also begin with `XFIR`
- [PICS (Macintosh animation)](../p/pics-macintosh-animation.md): animations for exchange on the Macintosh
- [SWF](../s/swf.md): Flash, also called Shockwave for a time

## Technical specification

Each chunk has a name (4 bytes), a length (4) and data. In little-endian files the names are written backwards too.

- `imap` comes first. It gives the position of `mmap` and the version.
- `mmap` lists all chunks: name, size and position, 20 bytes for each entry.
- `KEY*` says which chunks belong to which cast member, `CAS*` lists the members of a cast.
- `CASt` holds the properties of a member. Pictures are in `BITD`, palettes in `CLUT`, texts in `STXT`, sounds in `snd ` and other chunks, compiled scripts in `Lscr`.
- `VWCF`, later `DRCF`, holds the settings of the film, `VWSC` the score and `VWLB` its labels.

Packed films have `Fver`, `Fcdr` (the kinds of packing, itself packed with zlib), `ABMP` (the list of chunks) and `FGEI`, after which the data stand.

From ScummVM's source and Anthony Kleine's text.

## Open questions and notes

- PRONOM describes the two byte orders the wrong way round, says the editor of ArchiveTeam's page. TrID's names for protected films (`dxr-mac`, `dxr-pc`) do the same.
- Many CD-ROMs hold their films inside a player program. Its last 4 bytes give the position where the film begins, says the Team Earthquake Guide.
- Adobe stopped selling Director on 1 February 2017.

## Sources

- Date: [Wikipedia: Adobe Director](https://en.wikipedia.org/wiki/Adobe_Director): VideoWorks 1985, renamed Director in 1987
- TrID: [`dir.trid.xml`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dir.trid.xml), [`dir-be.trid.xml`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dir-be.trid.xml), [`dcr.trid.xml`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dcr.trid.xml), [`dcr-le.trid.xml`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/d/dcr-le.trid.xml), [`cst-director.trid.xml`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cst-director.trid.xml), [`cct.trid.xml`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/c/cct.trid.xml)
- [dexvert, `macromediaDirector.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/archive/macromediaDirector.js), with remarks on the tools
- [More Director Movie File Unofficial Documentation](https://docs.google.com/document/d/1jDBXE4Wv1AEga-o1Wi8xtlNZY4K2fHxW2Xs8RgARrqk/edit)
- [Team Earthquake Guide](https://docs.google.com/document/d/18FMRZ0EvR2uF9rKTtvt-TXyIMFIBVg13bUhmV3_iHD0/edit)
- [ScummVM, `archive.cpp`](https://github.com/scummvm/scummvm/blob/38bb05e42f218e982e31b32fbdf22be57fd86a73/engines/director/archive.cpp)
- [reverseShockwave: `.dir`](https://web.archive.org/web/2021/https://sites.google.com/site/reverseshockwave/home/dir-format)
- [`.dcr`](https://web.archive.org/web/2021/https://sites.google.com/site/reverseshockwave/home/dcr-format)
- [Shockwave (Director)](https://fileformats.archiveteam.org/wiki/Shockwave_(Director))
- [dexvert, `macroMindProjector.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/macroMindProjector/macroMindProjector.txt)
