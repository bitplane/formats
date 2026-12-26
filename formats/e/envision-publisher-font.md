---
id: envision-publisher-font
name: "EnVision Publisher font"
also_known_as: ["FF1", "Avery Font"]
kinds: ["vector"]
extensions: ["ff1", "svf"]
mime_types: []
platforms: ["DOS"]
developers: ["Software Vision Corporation"]
first_released: "~1992"
date_basis: "estimate from the date of the first version found; the version with these fonts has no date"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "second reader"]
---

# EnVision Publisher font

Outline fonts of EnVision Publisher, a page layout program for DOS. Avery's label programs seem to have used the same kind, because TrID knows it as "Avery Font".

## How to recognise it

- `.ff1`: `BD 7A 00 01 01 00 00 00` at the start. The number 1000 at offset 8 is the size of the em square
- `.svf`: `44 83 F9 F8` at the start, by TrID's list, from three files

## Versions and variants

- `.ff1` comes with EnVision Publisher Plus version 2
- `.svf` is in TrID's list as the font of EnVision Publisher. Version 2 has none. It is probably the font of the first versions

## What opens it

| Program | What it does |
|---|---|
| EnVision Publisher (DOS, closed) | the program itself |

## Documentation

No description was found.

- TrID's definitions: [`.svf`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sfv-evp.trid.xml) and [`.ff1`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/ff1.trid.xml)

## Samples

- 20 fonts `.FF1` in `EVP.zip` of [EnVision Publisher Plus version 2](https://archive.org/details/envision-publisher-plus-version-2)

## Original software

- [EnVision Publisher Plus version 2](https://archive.org/details/envision-publisher-plus-version-2) at the Internet Archive, as disk images and as a ZIP file
- [EnVision Publisher 1.54](https://archive.org/details/tsl-7977-7978) (1993)
- [EnVision Publisher 1.01](https://archive.org/details/transend-reader-disk-envision-publisher), a shareware disk
- [EnVision Publisher](https://archive.org/details/20240828-090207) (1992), sold by Micro Star

The programs were not run for this page.

## Related formats

- [EnVision Publisher document](../e/envision-publisher.md): the pages that use the fonts

## Technical specification

This was worked out from the 20 fonts of version 2. Their letters were drawn and look right. Numbers have the low byte first.

| Offset | Type | Meaning |
|---|---|---|
| 0 | 8 bytes | `BD 7A 00 01 01 00 00 00` |
| 8 | u16 | units in the em square: 1000 |
| 14 | u16 | first character: 32 |
| 16 | u16 | number of characters: 224 |
| 66 | text | name, ends with a zero byte |
| 102 | u16 | 116: where the counting of the places below starts |
| 192 | 224 × u16 | width of each character |
| 640 | 224 × u32 | place of each character, counted from offset 116 |

Each character has a head of 14 bytes:

| Offset | Type | Meaning |
|---|---|---|
| 0 | u16 | 1 |
| 2 | 4 × i16 | smallest x and y, largest x and y |
| 10 | u16 | size of the outline in bytes |
| 12 | u16 | not known, always a multiple of 6 |

An empty character ends there. In the others the outline follows, as a row of steps. Each step has one byte for its kind and then points with two i16 each:

| Kind | Points | Meaning |
|---|---|---|
| 0 | 1 | start of a new outline |
| 1 | 1 | straight line |
| 2 | 3 | cubic curve: two control points and the end |

The y axis points **down**. After the outline come other data, probably hints for small sizes.

## Open questions and notes

- The data after the outlines and the end of the file, where the copyright notice stands in a scrambled form
- `.svf`: none was at hand
- Which programs of Avery use such fonts

## Sources

- Date: [EnVision Publisher](https://archive.org/details/20240828-090207), a copy of 1992 at the Internet Archive
- [`.svf`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/s/sfv-evp.trid.xml)
- [`.ff1`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/f/ff1.trid.xml)
