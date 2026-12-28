---
id: fm-towns-v00
name: "Ugoku Zansu unpacked film V00 (FM Towns)"
also_known_as: ["V00", "VD00"]
kinds: ["video"]
extensions: ["v00"]
mime_types: []
platforms: ["FM Towns"]
developers: ["Hiroshi Toda"]
first_released: "<=1993"
date_basis: "sourced limit: the date of the manual on Free Software Collection 7"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# Ugoku Zansu unpacked film V00 (FM Towns)

Unpacked films for the FM Towns, a Japanese computer by Fujitsu. The program VDSYS of the free animation system Ugoku Zansu (動くざんす) writes them while it records from a video card. The sound goes into a second file of the same name with the extension `.snd`.

## How to recognise it

Begins with the text `VD00`. The extension is `.v00`.

## Versions and variants

None are described.

## What opens it

| Program | What it does |
|---|---|
| VDSYS | the author's own program; it records the films and packs them to V02 |

This comes from the program's manual. No files have been opened to test it.

## Documentation

- [`UGOKU.DOC`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FUGOKU.DOC), manual of Ugoku Zansu V2.1 L11c, in Japanese: its last part gives the format byte by byte
- [`V00SLX.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FVDSYS%2FV00SLX.C): source code from VDSYS, by the author

## Samples

None was found on the FM Towns Free Software Collections 7, 9, 10 and 11.

## Original software

- Ugoku Zansu V2.1 L11c, a free program in the folder `T_OS/TOOL/UGOKU` of [FM Towns Free Software Collection 11](https://archive.org/details/fm-towns-free-software-collection-11): [`VDSYS.EXP`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FVDSYS.EXP) makes these films. It was not opened

## Related formats

- [Ugoku Zansu packed film V02 (FM Towns)](../f/fm-towns-v02.md): the packed films of the same program
- [FM Towns MOV2 movie](../f/fm-towns-mov2.md): the films of the first version of the system

## Technical specification

From the author's manual. The numbers are presumably little-endian, as in V02.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `VD00` |
| 4 | 4 | size of the file without this head |
| 8 | 4 | number of frames |
| 12 | 4 | kind of data, always 0x80008000 |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | wait for each frame, 4 to 8 |
| 28 | 228 | empty |

After these 256 bytes the frames follow as plain pictures with 32,768 colours, 2 bytes a pixel. A frame of 160 × 120 pixels has 38,400 bytes.

## Open questions and notes

- VDSYS also has a table file, `VDSYS.TAB`, that belongs to the program and isn't a film.

## Sources

- Date: [FM Towns Free Software Collection 7](https://archive.org/details/fm-towns-free-software-collection-7), files of November 1993
- [`UGOKU.DOC`](https://archive.org/download/fm-towns-free-software-collection-11/FM%20Towns%20Free%20Software%20Collection%2011.iso/T_OS%2FTOOL%2FUGOKU%2FUGOKU.DOC)
- [`V00SLX.C`](https://archive.org/download/fm-towns-free-software-collection-9/FM%20Towns%20Free%20Software%20Collection%209.iso/SRC%2FVDSYS%2FV00SLX.C)
