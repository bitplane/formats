---
id: jwp-kanji-font
name: "JWP kanji font (F00)"
also_known_as: ["Japanese Word Processor kanji font"]
kinds: ["font"]
extensions: ["f00"]
mime_types: []
platforms: ["Windows"]
developers: ["Stephen Chung", "Glenn Rosenthal"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
---

# JWP kanji font (F00)

Bitmap fonts of Japanese characters for the free word processors JWP and JWPce.

## How to recognise it

TrID gives the bytes `37 3F 4E 42`, from 7 files. They are the start of the name of the font, so other fonts can begin differently.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [JWPce](https://github.com/somehume/JWPce) | the word processor, free with source |

## Documentation

- [JWPce, `jwp_font.cpp`](https://github.com/somehume/JWPce/blob/097f1cf6e597b6a1daca0e1220bc8974372a1816/jwp_font.cpp): the reader, with the header
- [TrID: Japanese Word Processor Kanji Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/j/jwp-f00.trid.xml): the first bytes

## Samples

- [`k16x16.f00`](https://github.com/ThemonChan/JWPCE/blob/9d9abd3b2df01fa3c782dd8e7a1156e0a42f2e23/k16x16.f00), [`k24x24.f00`](https://github.com/ThemonChan/JWPCE/blob/9d9abd3b2df01fa3c782dd8e7a1156e0a42f2e23/k24x24.f00) and [`k48x48.f00`](https://github.com/ThemonChan/JWPCE/blob/9d9abd3b2df01fa3c782dd8e7a1156e0a42f2e23/k48x48.f00) from JWPce 1.50

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The header has 64 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 40 | name of the font, 20 characters of 2 bytes |
| 40 | 2 | width in pixels |
| 42 | 2 | height in pixels |
| 44 | 2 | bytes for each character |
| 46 | 2 | number of extra characters for vertical text |
| 48 | 4 | where the bitmaps begin |
| 52 | 2 | whether the order of the characters has holes |
| 54 | 2 | gap between lines |
| 56 | 2 | gap between characters |
| 58 | 6 | not used |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [JWPce, `jwp_font.cpp`](https://github.com/somehume/JWPce/blob/097f1cf6e597b6a1daca0e1220bc8974372a1816/jwp_font.cpp)
- [TrID: Japanese Word Processor Kanji Font](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/j/jwp-f00.trid.xml)
