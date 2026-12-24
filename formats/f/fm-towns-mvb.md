---
id: fm-towns-mvb
name: "MVB film (FM Towns)"
also_known_as: []
kinds: ["video"]
extensions: ["mvb"]
mime_types: []
platforms: ["FM Towns"]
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
needs: ["date", "developer", "samples", "original software"]
---

# MVB film (FM Towns)

A film without packing for the FM Towns, a computer by Fujitsu.

## How to recognise it

The file starts with `BMAP` and the bytes 14 00 00 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [NihAV EOFDEC](https://nihav.org/eofdec.html) | converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2), file `src/input/decoders/mvb.rs`: a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `BMAP` |
| 4 | 4 | 20, probably the size of the head from here on |
| 8 | 4 | width |
| 12 | 4 | height |
| 16 | 4 | number of frames |
| 20 | 4 | time of a frame in thousandths of a second |
| 24 | | frames |

Each frame has width × height pixels of 2 bytes, the top row first. The lowest 5 bits are blue, the next 5 **red**, the next 5 **green**. This is the order of the computer's own memory.

## Open questions and notes

- This rests on one reader. No search for a second one was made.

## Sources

- Date: no source
- [NihAV EOFDEC 0.1.5, source archive](https://nihav.org/na_eofdec-0.1.5.tar.bz2)
