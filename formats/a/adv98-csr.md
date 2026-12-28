---
id: adv98-csr
name: "PC-98 CSR mouse cursors"
also_known_as: ["CSR", "MC"]
kinds: ["raster", "icon or cursor"]
extensions: ["csr", "dat"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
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
needs: ["date", "samples", "documentation"]
---

# PC-98 CSR mouse cursors

Mouse pointers and icons of Japanese adventure games for the NEC PC-98 computer. One file holds several, each with the point that does the clicking. The colours are not in the file.

## How to recognise it

A single picture starts with `MC`, a zero byte and 4F hex. A collection has no signature: the first number is the count of entries, the second is the place of the first entry, and that is 4 plus 2 times the count. The last number of the list is the size of the file.

## Versions and variants

| Kind | Header of a picture |
|---|---|
| with `MC` | 8 bytes, always 4 bit planes |
| plain | 4 bytes, 1 to 4 bit planes; how many isn't stored |

## What opens it

| Program | What it does |
|---|---|
| [lime-juice](https://github.com/FuzionCD/lime-juice) | turns a file into a folder of PNG pictures and back; the colours come from a GPC picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [lime-juice, `csr_decode.cpp`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/src/codec/csr/csr_decode.cpp): the reader, with notes. Its [`csr.h`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/src/codec/csr/csr.h) says that the layout of the `MC` kind comes from a contribution called "Cocktail Soft CSR tools". A search of public code found no other reader.

## Samples

None recorded yet.

## Original software

- [Can Can Bunny IDES](https://archive.org/details/can-can-bunny-ides), 1992, disc and floppy disk
- [Gokuraku Mandara](https://archive.org/details/gokuraku-mandara-pc98), FairyTale, October 1993, floppy disks
- [Virtuacall](https://archive.org/details/virtuacall), FairyTale, February 1995, floppy disks

Games for the PC-98, for adults. Not checked that they have this format.

## Related formats

- [PC-98 GPC](adv98-gpc.md): the pictures of the same games, which bring the colours

## Technical specification

Numbers are little-endian, 2 bytes each.

### Collection

| Size | Meaning |
|---|---|
| 2 | number of entries |
| 2 for each | place of the entry |
| 2 | size of the file |

An entry has two zero bytes, then one or more pictures up to the start of the next entry.

### Picture

| Size | Meaning |
|---|---|
| 4 | `MC`, 0, 4F hex; missing in the plain kind |
| 1 | clicking point from the left |
| 1 | clicking point from the top |
| 1 | width divided by 8 |
| 1 | height |
| | bit planes, one after the other |

A plane has its rows from the top, with the leftmost pixel in the highest bit of a byte. The first plane gives the lowest bit of the colour number.

In the plain kind the reader tries 1, 2, 3 and 4 planes and takes the first number with which the entry divides into whole pictures.

## Open questions and notes

- Whether one of the colours is clear isn't said.

## Sources

- Date: no source
- [lime-juice, `csr_decode.cpp`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/src/codec/csr/csr_decode.cpp)
- [`csr.h`](https://github.com/FuzionCD/lime-juice/blob/1b862f087e3b9b985f17af3ee744aca2607c72be/src/codec/csr/csr.h)
