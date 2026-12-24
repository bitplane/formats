---
id: digifax-g3
name: "Digifax G3 page"
also_known_as: ["PC Research fax", "DigiBoard fax", "DFAX"]
kinds: ["fax or scanned page"]
extensions: ["fax"]
mime_types: []
platforms: []
developers: ["PC Research", "DigiBoard"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# Digifax G3 page

Fax pages for the DigiFAX boards of DigiBoard: an ordinary Group 3 fax stream behind a header of 64 bytes with the name PC Research. Ghostscript can write the files, and other fax programs learned to skip the header because they were fed with Ghostscript's output.

## How to recognise it

Byte 0 is 0, followed by the text `PC Research, Inc` and another zero byte.

## Versions and variants

Normal pages have 98 lines per inch and fine pages 196, always with 204 pixels per inch across. Byte 29 says which.

## What opens it

| Program | What it does |
|---|---|
| mgetty's tools (`g32pbm`, `g3cat`) | skip the header and read the page; `g3cat` and `pbm2g3` can also write it |
| GIMP | its fax plug-in skips the header |
| Plan 9 `fax` | reads the header and sends the page |
| Ghostscript | only writes the files, with the devices `dfaxlow` and `dfaxhigh` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ghostscript's driver](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevdfax.c): the header as it is written.
- [g32pbm.c](https://github.com/Distrotech/mgetty/blob/969e2fa63635868665ffda9466774795e2b6fd61/g3/g32pbm.c) and [pbm2g3.c](https://github.com/Distrotech/mgetty/blob/969e2fa63635868665ffda9466774795e2b6fd61/g3/pbm2g3.c) of mgetty: reading and writing.
- [GIMP's fax plug-in](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/plug-ins/file-faxg3/faxg3.c): the test for the header.
- [Plan 9's fax program](https://github.com/brho/plan9/blob/89d43d2262ad43eb4b26c2a8d6a27cfeddb33828/sys/src/cmd/fax/file.c): the test for the header and the byte for the resolution.
- [Rules of the program `file`](https://github.com/file/file/blob/30349adcf563d00c361ead15fd93b336565d2ae8/magic/Magdir/modem): the signature and the byte for the resolution.

## Samples

None recorded yet.

## Original software

- [Ghostscript](https://www.ghostscript.com/)

## Related formats

- [CCITT Group 3](../c/ccitt-group-3.md), the coding of the page.

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | 0 |
| 1 | 17 | `PC Research, Inc` and a zero byte |
| 24 | 2 | Number of pages, low byte first |
| 26 | 2 | Number of this page, from 1, low byte first |
| 28 | 1 | 1; meaning not known |
| 29 | 1 | 1 fine, 0 normal |
| 45 | 1 | 40h fine, 0 normal |

All other bytes are 0. The page starts at byte 64. It is a one-dimensional Group 3 stream with an end-of-line code for each row. In Ghostscript's files every coded row is filled up to a whole byte.

For more than one page Ghostscript puts another header and page behind the first. The number of pages is only written into the first header.

## Open questions and notes

- The order of the bits differs. Ghostscript puts the first bit of a code into the highest bit of a byte unless told otherwise. The tools of mgetty expect it in the lowest bit unless the option `-r` is given.
- Bytes 28 and 45 are known only from Ghostscript's source, which doesn't explain them.

## Sources

- Date: no source
- [Ghostscript's driver](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/devices/gdevdfax.c)
- [g32pbm.c](https://github.com/Distrotech/mgetty/blob/969e2fa63635868665ffda9466774795e2b6fd61/g3/g32pbm.c)
- [pbm2g3.c](https://github.com/Distrotech/mgetty/blob/969e2fa63635868665ffda9466774795e2b6fd61/g3/pbm2g3.c)
- [GIMP's fax plug-in](https://github.com/GNOME/gimp/blob/b2325c1df8409e59c088482c5b2381e044aa0a29/plug-ins/file-faxg3/faxg3.c)
- [Plan 9's fax program](https://github.com/brho/plan9/blob/89d43d2262ad43eb4b26c2a8d6a27cfeddb33828/sys/src/cmd/fax/file.c)
- [Rules of the program `file`](https://github.com/file/file/blob/30349adcf563d00c361ead15fd93b336565d2ae8/magic/Magdir/modem)
