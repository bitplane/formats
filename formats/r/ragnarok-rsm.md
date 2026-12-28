---
id: ragnarok-rsm
name: "Ragnarok Online model (RSM)"
also_known_as: ["RSM", "RSM2", "GRSM"]
kinds: ["3D model or scene"]
extensions: ["rsm", "rsm2"]
mime_types: []
platforms: ["Windows"]
developers: ["Gravity"]
first_released: "<=2002"
date_basis: "sourced limit: the year of the game"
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

# Ragnarok Online model (RSM)

A building, tree or other thing in the landscape of the online game Ragnarok Online. Players and monsters are not stored this way.

## How to recognise it

`47 52 53 4D` ("GRSM") at the start, then two bytes with the version, the main number first.

## Versions and variants

| Version | What is new |
|---|---|
| 1.2 | colours for texture points, smoothing groups |
| 1.3 | a flag for each box |
| 1.4 | opacity of the whole model |
| 1.5 or 1.6 | key frames for the scale |
| 2.2 | several roots, key frames for the place, texts with a length before them |
| 2.3 | textures belong to the parts, and they can move |

Models of version 2 have the ending `.rsm2`.

## What opens it

| Program | What it does |
|---|---|
| roBrowser | the game in a web browser, open source; it reads the old versions |
| Korangar | free client written in Rust; its reader knows the versions up to 2.3 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [roBrowser: the loader](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Model.js)
- [Korangar: the structures](https://github.com/vE5li/korangar/blob/639eaabfeb6901b68697739ea84f7375e4c26783/ragnarok-formats/src/model.rs)
- [RagnarokFileFormats: notes on RSM](https://github.com/rdw-archive/RagnarokFileFormats/blob/986c100346217a26eb581d4f66244db5569ef78b/RSM.MD)

## Samples

None recorded yet.

## Original software

Ragnarok Online:

- [Several setup programs for Windows](https://archive.org/details/iRO_ver12.0) (the international version 4.0, 12.0 and Korean ones)
- [Game download](https://renewal.playragnarok.com/downloads/clientdownload.aspx) at the American site of the maker

## Related formats

- [Ragnarok Online ACT animation](../r/ragnarok-act.md), [Ragnarok Online SPR sprite](../r/ragnarok-spr.md): animations and pictures of the figures

## Technical specification

Numbers are little-endian, whole numbers have 32 bits unless said otherwise. This is the build before version 2.2. Names there have 40 bytes.

1. "GRSM" and the version
2. length of the animation, then kind of shading
3. since version 1.4, a byte for the opacity
4. 16 bytes that aren't used
5. number of textures and their names
6. name of the root part
7. number of parts, then the parts
8. before version 1.5, a list of key frames for the place: time and 3 floats
9. number of boxes. Each has 3 floats each for size, place and rotation, and since version 1.3 a flag.

**A part:**

1. its name and that of its parent
2. number of textures, and for each its number in the list of the model
3. a 3 x 3 matrix of floats
4. shift, 3 floats; place, 3 floats
5. rotation as an angle and an axis; scale, 3 floats
6. number of points, then x, y, z of each
7. number of texture points. Each has a colour of 4 bytes since version 1.2, then u and v as floats.
8. number of faces, then the faces
9. in later versions, key frames for the scale
10. key frames for the rotation: time and a quaternion x, y, z, w

**A face** is always a triangle: three numbers of points, three of texture points, and the number of a texture, all 16 bits; two unused bytes; whether both sides are seen; and since version 1.2 a smoothing group. All of these numbers count from 0.

## Open questions and notes

The readers disagree on the extra key frames of a part. roBrowser reads them from version 1.5 on and takes them as 3 floats for the place. Korangar reads them from 1.6 on, as 3 floats for the scale and one that isn't used. The notes in RagnarokFileFormats say that version 1.5 added the scale. They also say that old files were changed without a new version number.

Korangar's reader doesn't read the boxes at the end.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ragnarok_Online>
- [roBrowser: the loader](https://github.com/vthibault/roBrowser/blob/e4b5b53aa1f8b7e429bfa987ab321c96502ba1da/src/Loaders/Model.js)
- [Korangar: the structures](https://github.com/vE5li/korangar/blob/639eaabfeb6901b68697739ea84f7375e4c26783/ragnarok-formats/src/model.rs)
- [RagnarokFileFormats: notes on RSM](https://github.com/rdw-archive/RagnarokFileFormats/blob/986c100346217a26eb581d4f66244db5569ef78b/RSM.MD)
