---
id: samsung-qmage
name: "Samsung Qmage (QMG)"
also_known_as: ["Qmage", "QMG", "Quram Qmage"]
kinds: ["raster", "animation"]
extensions: ["qmg"]
mime_types: []
platforms: ["Android", "Samsung phones"]
developers: ["Quramsoft"]
first_released: "<=2014"
date_basis: "sourced limit: Samsung phones could read it from late 2014"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "none known"
status: researched
needs: ["date", "samples", "reverse engineering", "software that opens it"]
---

# Samsung Qmage (QMG)

A packed picture format in the themes and programs of Samsung phones. Only the signature and the names of the packings are known here, not how a picture is unpacked.

## How to recognise it

`QG` and two bytes with the version, or `QM` and the byte 1.

## Versions and variants

| Start | Version |
| --- | --- |
| `QM`, 1 | QMv1 |
| `QG`, 1, 0 | QG 1.0 |
| `QG`, 1, 1 | QG 1.1 |
| `QG`, 2, 0 | QG 2.0, from Android 10 |

The code for the oldest kind also looks for the signatures `IM`, `IT`, `IFEG`, `QW` and `PFR`.

## What opens it

None known. Samsung phones read it with their own version of the library Skia.

## Documentation

- Project Zero, [MMS Exploit Part 1](https://projectzero.google/2020/07/mms-exploit-part-1-introduction-to-qmage.html) and [Part 2](https://projectzero.google/2020/07/mms-exploit-part-2-effective-fuzzing-qmage.html): how the format was found, versions, names of the functions

## Samples



## Original software

- Theme and program tools for Samsung phones

## Related formats

- [JPEG](../j/jpeg.md) and [PNG](../p/png.md), which the same library reads

## Technical specification

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 2 | `QG` |
| 2 | 1 | main version |
| 3 | 1 | sub-version |

The rest of the head isn't described. What the description tells:

- It holds the size of the picture and tells which packing is used. The pixels can have a colour table.
- In version 2.0 the last byte of the head is a check: the four bytes of the length of the file, combined with exclusive or.
- There are several packings for pictures of 16 and 32 bits, with and without transparency, for grey pictures and for colour numbers. Some use run lengths or zlib, the largest are the maker's own. Version 2.0 also contains the code of WebP.

## Open questions and notes

- A file with version 1.2 is treated like 2.0, but without the check of the last byte. Such files aren't known outside of tests.
- This rests on one description, written by a researcher who looked for faults in the code. No search for a reader was made.

## Sources

- Date: <https://projectzero.google/2020/07/mms-exploit-part-1-introduction-to-qmage.html>
- [MMS Exploit Part 1](https://projectzero.google/2020/07/mms-exploit-part-1-introduction-to-qmage.html)
- [Part 2](https://projectzero.google/2020/07/mms-exploit-part-2-effective-fuzzing-qmage.html)
