---
id: fm-towns-livemovie-mve
name: "LiveMovie film (FM Towns)"
also_known_as: ["MVE", "TownsGEAR movie"]
kinds: ["video"]
extensions: ["mve"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Fujitsu"]
first_released: "<=1992"
date_basis: "sourced limit: a manual and a book of November and December 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "reverse engineering", "original software"]
---

# LiveMovie film (FM Towns)

Films with sound for the FM Towns, a Japanese computer by Fujitsu. They were recorded from a video card, either in TownsGEAR or in Fujitsu's film editor LiveMovie. The packing is Fujitsu's own and loses some detail.

## How to recognise it

| Offset | Value |
|---|---|
| 0 | `RIFF` |
| 4 | size, 4 bytes, little-endian |
| 8 | `FJMV` |
| 12 | `cftc` |

The extension is `.mve`. These bytes were seen in one file, [`M.MVE`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/GEAR%2FTRAIN2%2FGEAR_TR%2FM.MVE). A TrID definition made from 21 files has the same ones. Three other formats with this extension have nothing to do with it: [Fantavision movie (FANT, MVE)](../f/fantavision.md), [Interplay film (MVE)](../i/interplay-mve.md) and [Wing Commander III film (MVE)](../w/wing-commander-3-mve.md).

## Versions and variants

The Super Book describes two strengths of packing: "simple", to about a quarter, and "normal", to about a sixth.

## What opens it

| Program | What it does |
|---|---|
| Movie Player and TownsGEAR (Towns System Software V2.1 L20) | play the films |
| F-BASIC386 V2.1 | plays them with the command `MOVIE` and tells their size, length and title |
| [dexvert](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/video/fujitsuMovie.js) | turns them into AVI with a tool of its own |

This comes from the makers' documents and dexvert's source. No files have been opened to test it.

## Documentation

- [F-BASIC386 V2.1 manual](https://archive.org/details/FUJITSUFMTOWNSFBASIC386V2.11992_201809), 1992, in Japanese: `MOVIE INFO` tells frames per second, number of frames, running time, number of tracks, size of the picture, title, author and dates. The films run only in the mode with 32,768 colours
- [New FM TOWNS Super Book](https://archive.org/details/FMTOWNSSUPERBOOK1992), December 1992, in Japanese: one second of sound and one second of pictures take turns, the sound first
- [TownsGEAR V2.1 dictionary](https://archive.org/details/FUJITSUFMTOWNSTownsGEARTownsV2.11994), 1994, in Japanese: what the files are for

No description of the bytes was found.

## Samples

On the FM Towns Free Software Collections:

- Collection 9, 33 films, among them [`M.MVE`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/GEAR%2FTRAIN2%2FGEAR_TR%2FM.MVE) (60,094 bytes) and [`KOKERU.MVE`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/MOVIE%2FL_MOV%2FNOI_Z%2FKOKERU.MVE) (392,014 bytes)
- Collection 6, 3 films, among them [`KOINU2.MVE`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/GRAPHICS%2FL_MVE%2FKOINU%2FKOINU2.MVE) (814,061 bytes) and [`TETSUDO.MVE`](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/GRAPHICS%2FL_MVE%2FTETSUDO%2FTETSUDO.MVE) (840,510 bytes)
- Collection 7, 8 films, among them [`MIKA.MVE`](https://archive.org/download/fm-towns-free-software-collection-7/FM%20Towns%20Free%20Software%20Collection%207.iso/CHIHIRO%2FMOVIE%2FMIKA.MVE) (728,908 bytes)

Elsewhere: [eight films in the collection of dexvert](https://sembiance.com/fileFormatSamples/video/fujitsuMovie/).

## Original software

- LiveMovie V1.1 by Fujitsu, sold separately. No copy was found
- The player and the recorder TownsCAPTURE (`GXCAPT.EXP`) belong to Towns System Software V2.1 L20, which is in the [Redump set for the FM Towns](https://archive.org/details/noaen-redump-fujitsu-fm-towns). It was not opened

## Related formats

- [Multimedia Movie (RIFF RMMP)](../m/multimedia-movie-mmm.md): begins the same way, with `RMMP` in place of `FJMV`
- [MVB film (FM Towns)](../f/fm-towns-mvb.md): the unpacked pictures of LiveMovie
- [FM Towns MOV2 movie](../f/fm-towns-mov2.md) and [Ugoku Zansu packed film V02 (FM Towns)](../f/fm-towns-v02.md): other films of this computer

## Technical specification

Only the start is known, see above. The first chunk of the sample is a table of contents like the one of a Multimedia Movie: name, length, number and position of each chunk, 4 bytes each.

## Open questions and notes

- A film of 160 × 120 pixels and 13.5 seconds, 7.5 frames a second, takes about 860 KB, says the Super Book.
- The playback follows the sound and leaves out pictures when the computer is too slow.
- LiveMovie makes a "primary file" for editing first, says the TownsGEAR dictionary. Whether that is the MVB file isn't said.

## Sources

- Date: [F-BASIC386 V2.1 manual](https://archive.org/details/FUJITSUFMTOWNSFBASIC386V2.11992_201809), 1992, and [New FM TOWNS Super Book](https://archive.org/details/FMTOWNSSUPERBOOK1992), December 1992
- [micomBASIC, January 1993](https://archive.org/details/micomBASIC_1993-01), advertisement for LiveMovie V1.1
- [TownsGEAR V2.1 dictionary](https://archive.org/details/FUJITSUFMTOWNSTownsGEARTownsV2.11994)
- [TrID: Fujitsu Movie](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/video-mve-fujitsu.trid.xml)
- [dexvert, `fujitsuMovie.js`](https://github.com/Sembiance/dexvert/blob/9bf9cc42f2bd7f02c18d07bf0de8919cda49c876/src/format/video/fujitsuMovie.js)
