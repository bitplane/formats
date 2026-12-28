---
id: ragnarok-act
name: "Ragnarok Online ACT animation"
also_known_as: ["ACT"]
kinds: ["animation"]
extensions: ["act"]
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

# Ragnarok Online ACT animation

The movements of the figures in Ragnarok Online and Arcturus. The file has no pixels. It says which pictures of the SPR file with the same name are shown, where, how long, and with which sound.

## How to recognise it

`AC`, then two bytes with the version, the part after the point first: 05 02 is version 2.5.

## Versions and variants

| Version | What is new |
|---|---|
| 2.0 | colour, scale, turn and kind of picture for each layer; an event for each frame |
| 2.1 | a list of event names |
| 2.2 | the speed of each movement |
| 2.3 | anchor points |
| 2.4 | a second scale for the height |
| 2.5 | width and height for each layer |

## What opens it

| Program | What it does |
|---|---|
| [roBrowser](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Action.js) | plays the game in a web browser and reads the movements |
| [RagLite](https://github.com/RagnarokResearchLab/RagLite/blob/d1ce2b1e2136c46b1409d5c6701f64d7c3cddaf9/Core/FileFormats/RagnarokACT.lua) | a free game client that reads the movements |
| [zrenderer](https://github.com/zhad3/zrenderer/blob/b651017144bbafc92cc417032baeeba07a1304aa/source/resource/act.d) | draws whole figures from SPR and ACT files and saves them as PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ragnarok Research Lab, ACT](https://ragnarokresearchlab.github.io/file-formats/act/): the format and its versions
- [roBrowser, `Action.js`](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Action.js), [RagLite, `RagnarokACT.lua`](https://github.com/RagnarokResearchLab/RagLite/blob/d1ce2b1e2136c46b1409d5c6701f64d7c3cddaf9/Core/FileFormats/RagnarokACT.lua) and [zrenderer, `act.d`](https://github.com/zhad3/zrenderer/blob/b651017144bbafc92cc417032baeeba07a1304aa/source/resource/act.d): three readers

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

[Ragnarok Online SPR sprite](../r/ragnarok-spr.md) has the pictures.

## Technical specification

Numbers have the low byte first. Where nothing else is said, a number has 4 bytes. "Float" is a 32-bit floating-point number.

**Header:** `AC`, the version (2 bytes), the number of movements (2 bytes), and 10 unused bytes.

**Each movement:** the number of frames, then the frames.

**Each frame:**

1. 32 bytes that the game doesn't use
2. the number of layers, then the layers
3. from version 2.0 on: the number of an event, −1 for none
4. from version 2.3 on: the number of anchor points, then 16 bytes for each: 4 unknown bytes, x, y, and 4 unknown bytes.

**Each layer**, drawn in this order:

| Size | From version | Meaning |
|---|---|---|
| 4 | | x |
| 4 | | y |
| 4 | | number of the picture. −1 means none |
| 4 | | 1 for a mirrored picture |
| 4 | 2.0 | colour to mix in: red, green, blue, alpha |
| 4 | 2.0 | scale, float. From 2.4 on it is only for the width |
| 4 | 2.4 | scale for the height, float |
| 4 | 2.0 | turn in degrees |
| 4 | 2.0 | kind of picture: 0 with a palette, 1 with 32 bits |
| 4 | 2.5 | width |
| 4 | 2.5 | height |

**After the last movement:**

- from version 2.1 on: the number of events, then 40 bytes of text for each. The text is `atk` for the moment of a hit, or the name of a WAV file
- from version 2.2 on: a float for each movement, how long a frame stays. The value is a multiple of 24 or 25 thousandths of a second.

## Open questions and notes

- The documentation and RagLite count 24 thousandths of a second for a unit of speed, roBrowser 25.
- The documentation has the speeds from version 2.3 on. The three readers take them from 2.2 on.
- For version 2.4 the documentation shows three scale numbers. All three readers read two.
- zrenderer names the 32 bytes in front of a frame as two rectangles, an attack range and a fit range.

## Sources

- Date: [Arcturus](https://archive.org/details/ArcturusKORGravityCOLTD), 14 December 2000
- [Ragnarok Research Lab, ACT](https://ragnarokresearchlab.github.io/file-formats/act/)
- [roBrowser, `Action.js`](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Action.js)
- [RagLite, `RagnarokACT.lua`](https://github.com/RagnarokResearchLab/RagLite/blob/d1ce2b1e2136c46b1409d5c6701f64d7c3cddaf9/Core/FileFormats/RagnarokACT.lua)
- [zrenderer, `act.d`](https://github.com/zhad3/zrenderer/blob/b651017144bbafc92cc417032baeeba07a1304aa/source/resource/act.d)
