---
id: ragnarok-spr
name: "Ragnarok Online SPR sprite"
also_known_as: ["SPR"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Windows"]
developers: ["Gravity"]
first_released: "<=2000"
date_basis: "sourced limit: the year of the Korean release of Arcturus"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Ragnarok Online SPR sprite

A set of pictures from Ragnarok Online and the older game Arcturus. The pictures are parts such as heads, bodies and weapons. An ACT file puts them together and makes them move.

## How to recognise it

`SP`, then two bytes with the version. The small part of the number comes first: 01 02 is version 2.1.

## Versions and variants

| Version | What is new |
|---|---|
| 1.1 | pictures with a palette. Known only from Arcturus |
| 2.0 | pictures with 32 bits |
| 2.1 | pictures with a palette are packed |

## What opens it

| Program | What it does |
|---|---|
| [roBrowser](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Sprite.js) | plays the game in a web browser and reads the sprites |
| [RagLite](https://github.com/RagnarokResearchLab/RagLite/blob/d1ce2b1e2136c46b1409d5c6701f64d7c3cddaf9/Core/FileFormats/RagnarokSPR.lua) | a free game client that reads the sprites |
| [zrenderer](https://github.com/zhad3/zrenderer/blob/b651017144bbafc92cc417032baeeba07a1304aa/source/resource/spr.d) | draws whole figures from SPR and ACT files and saves them as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ragnarok Research Lab, SPR](https://ragnarokresearchlab.github.io/file-formats/spr/): the format and its versions
- [roBrowser, `Sprite.js`](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Sprite.js), [RagLite, `RagnarokSPR.lua`](https://github.com/RagnarokResearchLab/RagLite/blob/d1ce2b1e2136c46b1409d5c6701f64d7c3cddaf9/Core/FileFormats/RagnarokSPR.lua) and [zrenderer, `spr.d`](https://github.com/zhad3/zrenderer/blob/b651017144bbafc92cc417032baeeba07a1304aa/source/resource/spr.d): three readers

## Samples

None recorded yet.

## Original software

Ragnarok Online:

- [Several setup programs for Windows](https://archive.org/details/iRO_ver12.0) (the international version 4.0, 12.0 and Korean ones)
- [Game download](https://renewal.playragnarok.com/downloads/clientdownload.aspx) at the American site of the maker

Arcturus:

- [Arcturus: The Curse and Loss of Divinity](https://archive.org/details/ArcturusKORGravityCOLTD) (Korean, December 2000)
- [English demo](https://archive.org/details/arcturus_e3_demo) (April 2001)

## Related formats

[Ragnarok Online ACT animation](../r/ragnarok-act.md) has the movements that go with these pictures.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `SP` |
| 2 | 1 | version, part after the point |
| 3 | 1 | version, part before the point |
| 4 | 2 | number of pictures with a palette |
| 6 | 2 | number of pictures with 32 bits, from version 2.0 on |

The pictures with a palette follow, then the ones with 32 bits. The palette is the last 1,024 bytes of the file.

**Pictures with a palette.** Width and height have 2 bytes each. Up to version 2.0 the pixels follow, one byte each. From version 2.1 on there is the length of the packed pixels with 2 bytes, then the packed pixels: a byte other than 0 is a pixel, and 0 is followed by a count and stands for that many pixels of the colour 0. The top row comes first.

**Pictures with 32 bits.** Width and height have 2 bytes each. A pixel has the bytes alpha, blue, green, red. **The bottom row comes first** (roBrowser and zrenderer turn the picture over). These pictures are never packed.

**Palette.** 256 colours with red, green, blue and a fourth byte that isn't used. The colour 0 is transparent.

A picture whose width and height are both −1 is empty.

## Open questions and notes

- The count 0 after a 0 isn't allowed according to the documentation. RagLite stops there. roBrowser writes two pixels.
- The documentation lists the two bytes of the version in the other order. All three readers take the part after the point first.
- roBrowser expects no palette in version 1.0. The other sources don't know this version.

## Sources

- Date: [Arcturus](https://archive.org/details/ArcturusKORGravityCOLTD), 14 December 2000
- [Ragnarok Research Lab, SPR](https://ragnarokresearchlab.github.io/file-formats/spr/)
- [roBrowser, `Sprite.js`](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Sprite.js)
- [RagLite, `RagnarokSPR.lua`](https://github.com/RagnarokResearchLab/RagLite/blob/d1ce2b1e2136c46b1409d5c6701f64d7c3cddaf9/Core/FileFormats/RagnarokSPR.lua)
- [zrenderer, `spr.d`](https://github.com/zhad3/zrenderer/blob/b651017144bbafc92cc417032baeeba07a1304aa/source/resource/spr.d)
