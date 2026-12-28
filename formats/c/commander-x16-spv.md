---
id: commander-x16-spv
name: "Commander X16 sprite video (SPV)"
also_known_as: []
kinds: ["video"]
extensions: ["spv"]
mime_types: []
platforms: ["Commander X16", "DOS", "Amiga"]
developers: ["Anthony W. Henry"]
first_released: "<=2025"
date_basis: "sourced limit: the GitHub repository of the X16 Movie Maker was made on 12 September 2025"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date"]
---

# Commander X16 sprite video (SPV)

Moving pictures, built from sprites or from whole bitmaps, for the Commander X16, a new computer in the style of the 1980s.

## How to recognise it

`SPRV`, by a TrID definition made from 5 files.

## Versions and variants

The byte at offset 4 gives the kind:

| Kind | Content |
|---|---|
| 1 | sprites, with a palette for each frame |
| 2 | sprites without palettes: they are in a `.PAL` file, or the default ones are used |
| 3 | whole bitmaps, with a palette for each frame |
| 4, 9 | not in use yet |
| 6, 7, 8 | as 1, 2 and 3, with the sound in the same file |
| 21, 22, 23, 26, 27, 28 | as the kinds 20 lower, aligned to the sectors of a memory card |
| 86, 88 | for VGA and Mode X under DOS |
| 99 | Motion JPEG, for desktop computers |
| 199 | bit planes, for the Amiga |

## What opens it

| Program | What it does |
|---|---|
| [VIDKIT](https://github.com/ahenry3068/VIDKIT/tree/be22ce04fa273279d9f2cc04f6cbb03ba6ede3d4), library with source | plays the videos on the Commander X16 |
| [SPV-VIDEOPLAYER](https://github.com/ahenry3068/SPV-VIDEOPLAYER/tree/86277e23e8956256a94a53298253ea26fc1278b2), with source | plays them on a desktop computer |

The same author also has players for DOS and the Amiga.

## Documentation

- [TrID: `video-spv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/video-spv.trid.xml): the first bytes
- [X16 Video File Format](https://github.com/ahenry3068/VIDKIT/blob/be22ce04fa273279d9f2cc04f6cbb03ba6ede3d4/DOCUMENTS/X16_VIDEO_SPEC.16.md), draft 16, by the maker of the format, with parts on the [kinds](https://github.com/ahenry3068/VIDKIT/blob/be22ce04fa273279d9f2cc04f6cbb03ba6ede3d4/DOCUMENTS/SPEC-ADDENDUM-1-VTYPES.md), the [speed](https://github.com/ahenry3068/VIDKIT/blob/be22ce04fa273279d9f2cc04f6cbb03ba6ede3d4/DOCUMENTS/SPEC-ADDENDUM-2-FPS-CALC.md) and the [shape of the picture](https://github.com/ahenry3068/VIDKIT/blob/be22ce04fa273279d9f2cc04f6cbb03ba6ede3d4/DOCUMENTS/SPEC-ADDENDUM-3-ASPECT-HINTs.md)

## Samples

- [`T88B4.SPV`](https://github.com/ahenry3068/SPV-VIDEOPLAYER/raw/86277e23e8956256a94a53298253ea26fc1278b2/tests88/T88B4.SPV) (159,136 bytes): kind 88, 320 x 150 pixels, 6 frames in 4 bits
- [`PELICANS.SPV`](https://github.com/ahenry3068/VIDKIT/releases/download/VIDKIT2/PELICANS.SPV) (166,615,552 bytes), by the maker of the format

## Original software

- [X16 Movie Maker](https://github.com/ahenry3068/X16-MOVIEMAKER/tree/b38c1ad83479e315bd691efe590b38d15e724e4c) by Anthony W. Henry, with source: makes the files

## Related formats

None known.

## Technical specification

From the maker's description. Numbers have their lowest byte first. The header has 32 bytes:

| Offset | Bytes | Content |
|---|---|---|
| 0 | 4 | `SPRV` |
| 4 | 1 | kind |
| 5 | 1 | bits per pixel: 1, 2, 4 or 8 |
| 6 | 1 | frames per second |
| 7 | 2 | width and height of a sprite, one byte each |
| 9 | 2 | width of the frame |
| 11 | 2 | height of the frame |
| 13 | 4 | number of frames |
| 17 | 1 | shape of the picture, a letter: `N` 4:3, `W` 16:9, `T` 9:16, `K` tall and centred, `A` given at offset 25, `P` Amiga PAL |
| 18 | 1 | rate of the sound, 1 to 128, as the sound chip VERA takes it |
| 19 | 2 | bytes of sound for each frame |
| 21 | 1 | mark for extensions |
| 22 | 1 | settings of the sound: 20 (hexadecimal) for 16 bits, 10 for stereo |
| 23 | 2 | exact speed, with a fraction |
| 25 | 7 | extra values |

- In the kinds aligned to sectors, 480 empty bytes follow the header.
- Then each frame has its picture and after it its palette. A palette takes 512 bytes at 8 bits per pixel, 32 at 4, 8 at 2 and 4 at 1.
- With sound in the same file, the sound of a frame comes before its picture. The first frame has a double share of sound if a share is smaller than 2,049 bytes.
- Otherwise the sound is in a file `.SVA` of its own, which has no header. It is 8-bit signed mono unless the header says otherwise.

## Open questions and notes

- The forum of the Commander X16 has a topic about it, but refuses automated readers. It was not opened.

## Sources

- Date: [X16 Movie Maker](https://github.com/ahenry3068/X16-MOVIEMAKER/tree/b38c1ad83479e315bd691efe590b38d15e724e4c)
- [TrID: `video-spv`](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/v/video-spv.trid.xml)
- [X16 Video File Format](https://github.com/ahenry3068/VIDKIT/blob/be22ce04fa273279d9f2cc04f6cbb03ba6ede3d4/DOCUMENTS/X16_VIDEO_SPEC.16.md)
