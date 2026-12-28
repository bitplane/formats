---
id: multimedia-movie-mmm
name: "Multimedia Movie (RIFF RMMP)"
also_known_as: ["RIFF Multimedia Movie", "MMM movie"]
kinds: ["animation"]
extensions: ["mmm"]
mime_types: []
platforms: ["Windows", "FM Towns"]
developers: ["Microsoft", "MacroMind"]
first_released: "<=1990"
date_basis: "sourced limit: files on the Multimedia Development Kit 0.9 beta"
registry_ids:
  just_solve: "RIFF Multimedia Movie"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["riffMultimediaMovie"]
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Multimedia Movie (RIFF RMMP)

Films for Windows 3 with the Multimedia Extensions. They were made in MacroMind Director on the Macintosh and then turned into this format by Microsoft's Movie Converter. A film holds pictures ("cast members"), a score that moves them, sounds and texts. Fujitsu's FM Towns computers play the same files.

## How to recognise it

| Offset | Value |
|---|---|
| 0 | `RIFF` |
| 4 | size, 4 bytes, little-endian |
| 8 | `RMMP` |
| 12 | `cftc` or `CFTC`, the first chunk |

The extension is `.mmm`. The Multiple Master font metrics of Adobe use the same one.

## Versions and variants

Some files write the names of the chunks in capitals (`VWCF`), others in small letters (`vwcf`). A film of the beta of November 1990 has capitals, one of the finished kit of 1991 has small letters.

A film has 1, 4 or 8 bits per pixel, set by the colour depth of the Macintosh when it was saved. An 8-bit film can have cast members of 8 or 1 bits, a 4-bit film of 4 or 1.

## What opens it

| Program | What it does |
|---|---|
| [Deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mmm.c) (module `mmm`) | takes out the pictures as BMP; needs a palette for some of them |
| [ScummVM](https://github.com/scummvm/scummvm/blob/38bb05e42f218e982e31b32fbdf22be57fd86a73/engines/director/archive.cpp) | reads the container in its engine for Director games |
| [unMMM](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/unMMM/unMMM.js), part of dexvert | takes out the contents |
| [`dump_rmmp.py`](https://github.com/mainframed/HACKERS.EXE/blob/24f9b5b647a66839daea29bbde26080777cd2256/dump_rmmp.py) | takes pictures, sounds and texts out of one film |
| Multimedia Movie Player (`MMP.DLL`, `MCIMMP.DRV`) | Microsoft's own player for Windows 3 |

This comes from the tools' own source or documentation. No files have been opened to test them.

## Documentation

- [RIFF Multimedia Movie](https://fileformats.archiveteam.org/wiki/RIFF_Multimedia_Movie), Just Solve the File Format Problem: the container, the table of contents and the pictures
- [Deark, `modules/mmm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mmm.c): the names of the chunks, palettes, cursors and pictures
- [ScummVM, `archive.cpp`](https://github.com/scummvm/scummvm/blob/38bb05e42f218e982e31b32fbdf22be57fd86a73/engines/director/archive.cpp), class `RIFFArchive`: the table of contents
- [`readRMPP.c`](https://fileformats.archiveteam.org/wiki/User:Effect2/readRMPP.c): a small reader in C
- [`AUTHMMM.TXT`](https://archive.org/download/ms-mdk-1.0/CD_ROM%20%28MDK%20Retail%29%20ISO9660.iso/AUTHMMM.TXT), Multimedia Development Kit 1.0: Microsoft's advice on making these films, with the colour depths
- [`MMP.H`](https://archive.org/download/ms-mdk-1.0/CD_ROM%20%28MDK%20Retail%29%20ISO9660.iso/INCLUDE%2FMMP.H), the same kit: what the player tells about a film
- [Folder with `MMPF.ZIP` and `MMPLAY.ZIP`](http://cd.textfiles.com/cica/cica9308/WIN_NT/MULTIMED/SAMPLES/) on a CICA disc: C sources, one that takes a film file apart and one that plays it. Its list of files says that Microsoft's own text on the format is lacking
- [Microsoft Windows Multimedia Programmer's Reference](https://archive.org/details/microsoftwindow200micr), 1991: the Internet Archive's search shows a chapter "Multimedia Movie File Format (RMMP)" from page 8-31 on. The book can only be borrowed; not opened
- [Multimedia Authoring and Tools Guide](https://archive.org/details/microsoftwindow000micr), on the Movie Converter; can only be borrowed; not opened

## Samples

- [dexvert samples: riffMultimediaMovie](https://sembiance.com/fileFormatSamples/archive/riffMultimediaMovie/), 15 files
- [Microsoft Works, Gateway 2000 Edition](https://archive.org/details/Microsoft_Works_-_Gateway_2000_Edition_Microsoft_1991), a CD-ROM: 168 films in its folders `DEMO`, `HELP286`, `HELP386`, `MMEDIA` and others, for example [`WPMOVE.MMM`](https://archive.org/download/Microsoft_Works_-_Gateway_2000_Edition_Microsoft_1991/Microsoft%20Works%20-%20Gateway%202000%20Edition%20%28Microsoft%29%20%281991%29.iso/HELP286%2FWPMOVE.MMM) (41,638 bytes) and [`BMOUSEL4.MMM`](https://archive.org/download/Microsoft_Works_-_Gateway_2000_Edition_Microsoft_1991/Microsoft%20Works%20-%20Gateway%202000%20Edition%20%28Microsoft%29%20%281991%29.iso/MMEDIA%2FBMOUSEL4.MMM) (43,324 bytes)
- Multimedia Development Kit 1.0 (1991): [`SAMPLE.MMM`](https://archive.org/download/ms-mdk-1.0/CD_ROM%20%28MDK%20Retail%29%20ISO9660.iso/MMSAMPLE%2FMMPLAY%2FSAMPLE.MMM) (12,304 bytes), and seven more in `VIEWER/USA/ANIMATE`, for example [`GRWNGBLB.MMM`](https://archive.org/download/ms-mdk-1.0/CD_ROM%20%28MDK%20Retail%29%20ISO9660.iso/VIEWER%2FUSA%2FANIMATE%2FGRWNGBLB.MMM) (45,290 bytes)
- Multimedia Development Kit 0.9 beta (1990), with names in capitals: [`MOLECULE.MMM`](https://archive.org/download/ms-mdk-0.9/MDKBeta_DevEnvironment_ISO9660.iso/MWINDOWS%2FMOLECULE.MMM) (40,068 bytes), [`MICROSFT.MMM`](https://archive.org/download/ms-mdk-0.9/MDKBeta_DevEnvironment_ISO9660.iso/MWINDOWS%2FMICROSFT.MMM) (266,734 bytes) and [`THEGULF.MMM`](https://archive.org/download/ms-mdk-0.9/MDKBeta_DevEnvironment_ISO9660.iso/MWINDOWS%2FTHEGULF.MMM) (258,914 bytes)
- From the FM Towns, 8 films each on Free Software Collections 6 and 9 and 2 on 7: [`WALK.MMM`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/MOVIE%2FL_ANI%2FPINGU%2FWALK.MMM) (12,218 bytes) and [`UKIUSA.MMM`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/OH_TOWNS%2FYASUKA%2FUKIUSA.MMM) (26,615 bytes) on Collection 9; [`OTEMOICN.MMM`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/GRAPHICS%2FL_ANIM%2FA_PAR%2FOTEMOICN.MMM) (129,586 bytes) on Collection 6

## Original software

- [Microsoft Multimedia Development Kit 1.0](https://archive.org/details/ms-mdk-1.0), 1991, with the player and its source code in C (folder `MMSAMPLE/MMPLAY`). Whether the Movie Converter for the Macintosh is on the disc isn't known
- [Multimedia Development Kit 0.9 beta](https://archive.org/details/ms-mdk-0.9), 1990
- The films began in MacroMind Director: see [Director movie](../m/macromedia-director-movie.md)
- For the FM Towns, Fujitsu sold LiveAnimation V1.1, which makes these films. No copy was found. The player is in Towns System Software V2.1 L20, which is in the [Redump set for the FM Towns](https://archive.org/details/noaen-redump-fujitsu-fm-towns)

None of them was opened for this page.

## Related formats

- [Director movie](../m/macromedia-director-movie.md): the films of the program itself; the names of the chunks are partly the same
- [LiveMovie film (FM Towns)](../f/fm-towns-livemovie-mve.md): a film with sound from the FM Towns, built like this one

## Technical specification

All numbers are little-endian. After the first 12 bytes the file is a row of chunks, without a `LIST`.

| Part of a chunk | Bytes |
|---|---|
| name | 4 |
| length of what follows | 4 |
| number of the resource | 4 |
| name of the resource, its length first; often empty | padded to an even length |
| data | |

The first chunk is the table of contents. It has 16 bytes for each chunk (name, length, number, position in the file) and ends with a name of zeros.

| Chunk | Content |
|---|---|
| `dib ` | a picture like a Windows DIB, after 2 zero bytes and without a colour table. Pictures of 1 bit have their rows in the other order |
| `clut` | palette of 16 or 256 colours, 6 bytes each, 16-bit big-endian numbers, last colour first |
| `snd ` | sound |
| `str ` | text, among them the title |
| `stxt` | text of a cast member |
| `ver ` | version |
| `vwcf`, `vwcr`, `vwsc`, `vwfm`, `vwlb`, `vwtl`, `vwac` | settings, cast, score, fonts, labels and actions of the film |

From ArchiveTeam's page, Deark and ScummVM.

## Open questions and notes

- Microsoft and MacroMind are both named in the copyright notes of the player's header file.
- ArchiveTeam's page says that the first RIFF specification lists this format and promises a description that never comes. The 1992 update that is on the CD-ROM of the Encyclopedia of Graphics File Formats doesn't name it at all.
- In May 1990 MacroMind announced a Windows player for Director films, for July and August of that year. Whether it read this format isn't said.
- The Windows program `HACKERS.EXE` holds such a film inside. `dump_rmmp.py` was written for that one.
- The [Team Earthquake Guide](https://docs.google.com/document/d/18FMRZ0EvR2uF9rKTtvt-TXyIMFIBVg13bUhmV3_iHD0/edit) names Director 3 and earlier as the origin of these films.
- A utility named Gaffer could also convert films from the Macintosh to this format, says ArchiveTeam's page.
- A film may need other files beside it, and its palette can be missing.

## Sources

- Date: [Multimedia Development Kit 0.9 beta](https://archive.org/details/ms-mdk-0.9), whose three films are dated 9 November 1990
- [InfoWorld, 28 May 1990](https://archive.org/details/bub_gb_nzsEAAAAMBAJ), on MacroMind's Windows player
- [COMPUTE!, June 1991](https://archive.org/details/compute-complete-set-nrp), which lists "a multimedia-movie-file format (MMM)" among the parts of RIFF
- [New FM TOWNS Super Book](https://archive.org/details/FMTOWNSSUPERBOOK1992), December 1992, in Japanese: on the format on the FM Towns
- [Microsoft's update to the RIFF specification](https://archive.org/download/EncyclopediaOfGraphicsFileFormatsCompanionCd-rom/GFF_CD.ISO/FORMATS%2FMSRIFF%2FSPEC%2FMS_RIFF.TXT), 29 July 1992
- [TrID: `video-mmm.trid.xml`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/video-mmm.trid.xml)
- [file(1), `riff`](https://web.mit.edu/freebsd/head/contrib/file/magic/Magdir/riff)
- [RIFF Multimedia Movie](https://fileformats.archiveteam.org/wiki/RIFF_Multimedia_Movie)
- [Deark, `modules/mmm.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/mmm.c)
- [ScummVM, `archive.cpp`](https://github.com/scummvm/scummvm/blob/38bb05e42f218e982e31b32fbdf22be57fd86a73/engines/director/archive.cpp)
- [`readRMPP.c`](https://fileformats.archiveteam.org/wiki/User:Effect2/readRMPP.c)
- [`AUTHMMM.TXT`](https://archive.org/download/ms-mdk-1.0/CD_ROM%20%28MDK%20Retail%29%20ISO9660.iso/AUTHMMM.TXT)
- [`MMP.H`](https://archive.org/download/ms-mdk-1.0/CD_ROM%20%28MDK%20Retail%29%20ISO9660.iso/INCLUDE%2FMMP.H)
- [Folder with `MMPF.ZIP` and `MMPLAY.ZIP`](http://cd.textfiles.com/cica/cica9308/WIN_NT/MULTIMED/SAMPLES/)
