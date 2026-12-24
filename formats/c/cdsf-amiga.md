---
id: cdsf-amiga
name: "Component Data Stream Format (CDSF)"
also_known_as: []
kinds: ["animation"]
extensions: []
mime_types: []
platforms: ["Amiga"]
developers: ["Christian Effenberger"]
first_released: "1996"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["samples", "software that opens it"]
---

# Component Data Stream Format (CDSF)

A plan for a film format for the Amiga, which was to follow CDXL and ANIM. Films were to have sound in up to 16 languages, texts, and places to click that lead to another film. The author asked for other programmers to help. No program that uses it was found.

## How to recognise it

As planned, `FORM` at the start and `CDSF` at offset 8

## Versions and variants

None recorded.

## What opens it

None found.

## Documentation

- [Readme on Aminet](https://aminet.net/gfx/misc/anim_concept.readme) (partly German); the archive has the description `CDSF.guide` (in German)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CDXL](../c/cdxl.md): the film format it was to follow
- [IFF ANIM](../i/iff-anim.md)

## Technical specification

From `CDSF.guide`, which is a sketch. Numbers have the high byte first. The file is an IFF file with other IFF files inside:

- `FORM AVTD`: a small picture, a short sound and a text for a list of files
- one or more `FORM CPDS`, each a stream. A stream has a header `DSHD` and pieces `FORM CDSC`
- a piece has a picture (`FORM ILBM`, whole or as changes), sound (`FORM 8SVX`, or `16SV` with 16 bits), and other things such as text (`FORM FTXT`)

**`DSHD`:**

| Size | Meaning |
|---|---|
| 4 | checksum |
| 1 | number of the stream |
| 31 | name |
| 4, 4, 4 | length of this stream, the one before and the next |
| 4 | length of the largest piece |
| 2 | number of pieces |
| 2, 4 | 0 |
| 2, 2 | width and height |
| 4, 4 | smallest and largest number of bytes in a second |
| 4, 4, 4 | 0 |

Codes were planned for packed pictures: `RLE`, `RGB`, `YUV` and `DLT` with one more letter for the kind, `MPEG` and `JPEG`. How most of them pack the pixels isn't described.

## Open questions and notes

None recorded yet.

## Sources

- [Readme on Aminet](https://aminet.net/gfx/misc/anim_concept.readme)
