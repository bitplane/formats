---
id: fm-towns-v02
name: "Ugoku Zansu packed film V02 (FM Towns)"
also_known_as: ["V02", "VD02"]
kinds: ["video"]
extensions: ["v02"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Hiroshi Toda"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the files on Free Software Collection 6"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# Ugoku Zansu packed film V02 (FM Towns)

Packed films with sound for the FM Towns, a Japanese computer by Fujitsu. They belong to Ugoku Zansu (動くざんす), a free animation system by Hiroshi Toda, and are made by its program VDSYS from a video card or from unpacked films.

## How to recognise it

Begins with the text `VD02`. The extension is `.v02`.

## Versions and variants

- Kind 6 and kind 7, in the field at offset 12. The manual of version 1.1c knows only kind 6.
- Usual sizes are 128 × 96, 160 × 120 and 192 × 144 pixels.

## What opens it

| Program | What it does |
|---|---|
| MOVPLAY, MOVPLAY2, VDSYS | the author's own programs; they play the films |

This comes from the programs' manuals. No files have been opened to test it.

## Documentation

- [`UGOKU.DOC`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FUGOKU.DOC), manual of Ugoku Zansu V2.1 L11c, in Japanese: its last part gives the formats MOV2, V02 and V00 byte by byte. Older ones: [V2.1 L11](https://archive.org/download/fm-towns-free-software-collection-8/FM%20Towns%20Free%20Software%20Collection%208.iso/T_OS%2FUGOKU%2FUGOKU.DOC), [V2.1 L10](https://archive.org/download/fm-towns-free-software-collection-7/FM%20Towns%20Free%20Software%20Collection%207.iso/T_OS%2FUGOKU%2FUGOKU.DOC), [V1.1c](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/TODA%2FUGOKU%2FUGOKU.DOC)
- The author's source code on Free Software Collection 9: [`V02_CK.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FUGOKULIB%2FUGOKU%2FV02_LIB%2FV02_CK.C) and [`V02_MP.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FUGOKULIB%2FUGOKU%2FV02_LIB%2FV02_MP.C) for a player, [`VD_02.ASM`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FUGOKULIB%2FUGOKU%2FV02_LIB%2FVD_02.ASM) for the unpacking, [`DV02SX.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FVDSYS%2FDV02SX.C) from VDSYS

## Samples

On the FM Towns Free Software Collections:

- Collection 9, 15 films, for example [`KOROGERU.V02`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/MOVIE%2FUGOKU%2FKONISHI%2FOSAKAYMA%2FKOROGERU.V02) (711,674 bytes)
- Collection 7, 10 films, for example [`HASIDATE.V02`](https://archive.org/download/fm-towns-free-software-collection-7/FM%20Towns%20Free%20Software%20Collection%207.iso/GRAPHICS%2FUGOKU%2FNAMY%2FHASIDATE.V02) (764,384 bytes) and [`HANABI.V02`](https://archive.org/download/fm-towns-free-software-collection-7/FM%20Towns%20Free%20Software%20Collection%207.iso/GRAPHICS%2FUGOKU%2FNAMY%2FHANABI.V02) (1,188,291 bytes)
- Collection 8: [`EYE.V02`](https://archive.org/download/fm-towns-free-software-collection-8/FM%20Towns%20Free%20Software%20Collection%208.iso/GRAPHICS%2FUGOKU%2FMETKC%2FEYE.V02) (68,304 bytes) and [`MOUTH.V02`](https://archive.org/download/fm-towns-free-software-collection-8/FM%20Towns%20Free%20Software%20Collection%208.iso/GRAPHICS%2FUGOKU%2FMETKC%2FMOUTH.V02) (83,820 bytes). The Internet Archive adds an error page of about 2,300 bytes to the end of some files that it takes out of this disc

## Original software

All are free programs on the FM Towns Free Software Collections:

- Ugoku Zansu V2.1 L11c, folder `T_OS/TOOL/UGOKU` of [Collection 11](https://archive.org/details/fm-towns-free-software-collection-11): [`VDSYS.EXP`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FVDSYS.EXP) makes the films, [`MOVRLF.EXP`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FMOVRLF.EXP) is another of its tools
- MOVPLAY2, folder `T_OS/MOVPLAY2` of [Collection 6](https://archive.org/details/fm-towns-free-software-collection-6), a player by Jun Somekawa and Hiroshi Toda

None of them was opened for this page.

## Related formats

- [Ugoku Zansu unpacked film V00 (FM Towns)](../f/fm-towns-v00.md): the unpacked films of the same program
- [FM Towns MOV2 movie](../f/fm-towns-mov2.md): the films of the first version of the system
- [MVB film (FM Towns)](../f/fm-towns-mvb.md): unpacked films of Fujitsu's LiveMovie, which VDSYS can turn into this format

## Technical specification

From the author's manual. The numbers are little-endian.

A file has a head (256 bytes), a table from YC to BRG colours (32,768 bytes), a table for Y (512 bytes) and then "binders".

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `VD02` |
| 4 | 4 | size of the file without this head |
| 8 | 4 | number of frames |
| 12 | 4 | kind of data, 6 or 7 |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | wait for each frame, 4 to 8 |
| 28 | 4 | frames in a binder |
| 32 | 4 | sampling rate of the sound, 6000 to 19200 |
| 36 | 4 | bytes of sound in a binder |
| 40 | 216 | empty |

A binder has a head of 32 bytes (number, 4 bytes; size without this head, 4 bytes; the rest empty), its sound and its frames. A frame begins with the number of its blocks (2 bytes). Each block has a kind (2 bytes), a size (4 bytes) and data.

## Open questions and notes

- The author allows everyone to pass on the programs if the manual is included.

## Sources

- Date: [FM Towns Free Software Collection 6](https://archive.org/details/fm-towns-free-software-collection-6), files of July 1993
- [`UGOKU.DOC`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FUGOKU.DOC)
- [V2.1 L11](https://archive.org/download/fm-towns-free-software-collection-8/FM%20Towns%20Free%20Software%20Collection%208.iso/T_OS%2FUGOKU%2FUGOKU.DOC)
- [V2.1 L10](https://archive.org/download/fm-towns-free-software-collection-7/FM%20Towns%20Free%20Software%20Collection%207.iso/T_OS%2FUGOKU%2FUGOKU.DOC)
- [V1.1c](https://archive.org/download/fm-towns-free-software-collection-6/FM%20Towns%20Free%20Software%20Collection%206.iso/TODA%2FUGOKU%2FUGOKU.DOC)
- [`V02_CK.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FUGOKULIB%2FUGOKU%2FV02_LIB%2FV02_CK.C)
- [`V02_MP.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FUGOKULIB%2FUGOKU%2FV02_LIB%2FV02_MP.C)
- [`VD_02.ASM`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FUGOKULIB%2FUGOKU%2FV02_LIB%2FVD_02.ASM)
- [`DV02SX.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FVDSYS%2FDV02SX.C)
