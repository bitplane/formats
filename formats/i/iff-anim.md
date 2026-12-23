---
id: iff-anim
name: "IFF ANIM"
also_known_as: []
kinds: ["animation"]
extensions: ["anim"]
mime_types: []
platforms: ["Amiga"]
developers: ["Sparta Inc."]
first_released: "1988"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffANIM"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# IFF ANIM

ANIM is the usual format for animations on the Amiga. It stores the first picture in full and then only what changes. Gary Bonham made it at Sparta Inc. in 1988.

## How to recognise it

Files begin with `FORM`, with `ANIMFORM` at offset 8 (TrID).

Names other tools give it: `IFF ANIM`, `deark: anim (IFF-ANIM)`.

## Versions and variants

Each picture says how its changes are stored:

| Method | What it is | Source |
|---|---|---|
| 0 | full picture | Wikipedia |
| 1 | XOR | Wikipedia |
| 2, 3, 4 | long, short and general delta | Wikipedia |
| 5 | byte vertical delta, the most common | Wikipedia |
| 6 | like 5, for 3D pictures | Wikipedia |
| 7, 8 | like 5, with larger units | Wikipedia |
| J | Eric Graham's method for Sculpt 3D | Wikipedia |

## What opens it

| Program | What it does |
|---|---|
| FFmpeg | accepts the type; which methods it can unpack was not checked |
| deark | recognises the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)

## Samples

None recorded yet.

## Original software

- Videoscape and Video Titler, by Aegis Development, for the Amiga: the first programs to use it (Wikipedia)

## Related formats

- [ILBM](../i/ilbm.md): the picture format inside

## Technical specification

A file of type `ANIM` that holds one [ILBM](../i/ilbm.md) form for each picture. The first has a `BODY`. The others have a header `ANHD` with the method and the timing, and the changes in `DLTA`.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)
- <https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/libavformat/iff.c>
- [Wikipedia: ANIM](https://en.wikipedia.org/wiki/ANIM)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF ANIM (Amiga delta/RLE encoded bitmap animation))
