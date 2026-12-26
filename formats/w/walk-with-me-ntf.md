---
id: walk-with-me-ntf
name: "Walk with Me texture (NTF, XTF)"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: ["ntf", "xtf"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["Nintendo"]
first_released: "<=2008"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Personal_Trainer:_Walking)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples", "software that opens it", "specification"]
---

# Walk with Me texture (NTF, XTF)

Textures of the step counter game Walk with Me for the Nintendo DS. `.ntf` holds one picture, `.xtf` holds one or more pictures with a list of other data.

## How to recognise it

There is no signature. An `.ntf` file starts with the 4-byte numbers 12 and 1.

## Versions and variants

None recorded.

## What opens it

Nothing found.

## Documentation

- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm) by Martin Korth

## Samples

None recorded yet.

## Original software

- Walk with Me! Do You Know Your Walking Routine?

## Related formats

- [Nintendo DS textures (NSBTX)](../n/nintendo-ds-nsbtx.md): explains the texture kinds 1 to 7 of the console

## Technical specification

Numbers have the low byte first.

**`.ntf`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | always 12 |
| 4 | 4 | always 1, perhaps the number of pictures |
| 8 | 24 | head of the picture |
| 32 | | pixels, then the palette |

Head of a picture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in pixels |
| 2 | 2 | height in pixels |
| 4 | 2 | width as a power of two: 8 << n |
| 6 | 2 | height as a power of two: 8 << n |
| 8 | 4 | texture kind of the console, 1 to 7 |
| 12 | 4 | bytes of the pixels |
| 16 | 4 | bytes of the palette, 2 for each colour |
| 20 | 4 | 0 |

**`.xtf`**. The file starts with the offset of the picture part and the number of entries in a list (4 bytes each), then an unknown number 12. The list has 8 bytes for each entry. The picture part starts with an unknown number 8 and the number of pictures. Each picture has the same head as above, then its pixels and its palette.

## Open questions and notes

- GBATEK isn't sure about the size of the field for the texture kind.
- Still to find: meaning of the list in `.xtf`

## Sources

- [Wikipedia: Walk with me! Do you know your walking routine?](https://en.wikipedia.org/wiki/Personal_Trainer:_Walking): makers and year
- [GBATEK: DS Files, 2D Video](https://problemkaputt.de/gbatek-ds-files-2d-video.htm)
