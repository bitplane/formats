---
id: navigon-map
name: "Navigon map container (NgFs; MAP, NFS)"
also_known_as: ["NgFs"]
kinds: ["scientific or geospatial", "document, catalogue or container"]
extensions: ["map", "nfs", "afs"]
mime_types: []
platforms: ["Windows CE", "GPS devices"]
developers: ["Navigon"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "software that opens it"]
---

# Navigon map container (NgFs; MAP, NFS)

A container in which Navigon's navigation programs keep maps, icons, voices and screens. How the map tables inside are built is not known.

## How to recognise it

The first four bytes are `11 FE D5 0B`, then the version, 5 in all files seen.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [nfs_extract.py](https://github.com/mrnfrancesco/4nsf-devkit/blob/b4530307aa79668cb288eb7db0e57de2f8056990/tools/nfs_extract.py) (Python, source on GitHub) | takes the parts out of the container; its writer checked it on the 74 `.nfs` files of one device. It does not show the map |

## Documentation

- [File formats](https://github.com/mrnfrancesco/4nsf-devkit/blob/b4530307aa79668cb288eb7db0e57de2f8056990/docs/system/file-formats.md) in 4nsf-devkit: the container, worked out from files

## Samples

None recorded yet.

## Original software

- [NAVIGON 1.4](https://archive.org/details/NAVIGON_1.4_ios_3.0), for iOS
- [NAVIGON 1.7](https://archive.org/details/NAVIGON_1.7_ios_3.0), for iOS
- [Disc of the Navigon 8310](https://archive.org/details/HERAREFRESH), 2009, for Windows: the program NAVIGON Fresh, which keeps the device up to date

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Little-endian; the checksums are Adler-32.

| Offset | Meaning |
|---|---|
| 0 | the mark above |
| 4 | version, 5 |
| 8 | place of the table of parts, `0x1000` |
| `0x18`, `0x1C` | packed and unpacked size of the information block |
| `0x24` | number of parts |
| `0x2C`, `0x30` | packed and unpacked size of the names |
| `0x44` | checksum of the header |
| `0x48` | information block, packed with zlib: who made the file and when |

Each part starts with the bytes `17 0D D3 05`. It is stored as it is (kind 0) or packed with zlib in pages of 4096 bytes (kind 3).

## Open questions and notes

- Whether the versions for iOS keep their maps in the same container was not checked.
- The tables inside a `.map` have the endings `.tbi`, `.nbx` and `.idx`; the description calls them not understood.
- The [TrID list](https://mark0.net/soft-trid-deflist-m.html) has the same start for Navigon maps from 15 files.

## Sources

- Date: no source
- [File formats](https://github.com/mrnfrancesco/4nsf-devkit/blob/b4530307aa79668cb288eb7db0e57de2f8056990/docs/system/file-formats.md)
