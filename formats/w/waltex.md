---
id: waltex
name: "WALTEX (Where's My Water?)"
also_known_as: ["Walaber texture"]
kinds: ["texture"]
extensions: ["waltex"]
mime_types: []
platforms: ["iOS", "Android", "Windows", "Windows Phone", "macOS"]
developers: ["Walaber"]
first_released: "<=2011"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# WALTEX (Where's My Water?)

Pictures in the games Where's My Water? and Where's My Perry?. The pixels are not packed.

## How to recognise it

The file starts with `WALT`. In TrID's sample files the bytes `01 03` follow, for version 1 and pixel format 3.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [wmwpy](https://github.com/wmw-modding/wmwpy) | Python library that reads and writes the files and adds them to Pillow |
| [Waltex Extractor](https://github.com/E12Dragon/Waltex-Extractor) | changes the files to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`waltex.py`](https://github.com/wmw-modding/wmwpy/blob/8488c73f89fdf6e1b7c39d31d2485bc17c9ea476/src/wmwpy/utils/waltex.py), wmwpy
- [`main.py`](https://github.com/E12Dragon/Waltex-Extractor/blob/1a746836e39c6cc25d1450a87074f55f2aa076e3/main.py), Waltex Extractor
- [TrID's list](https://mark0.net/soft-trid-deflist-w.html)

## Samples

None recorded yet.

## Original software

- [Where's My Water?](https://archive.org/details/com.disney.SwampyGame_Wheres_My_Water): September 2011, versions 1.0.0 and 1.0.2 for iOS
- [Archive of the series](https://archive.org/details/wmw-archive): many versions, for example `wmw/full/android/wmw-1.2.0.apk` (24,448,822 bytes) and `wmw/full/mac/wmw-1.13.10.zip`, and Where's My Perry? as `wmp/full/ios/wmp-1.0.1.ipa` and `wmp/free/android/wmpf-1.0.5.apk`

The pictures are not visible in the file lists.

## Related formats

None known.

## Technical specification

From the two readers. Numbers are little-endian. The header has 16 bytes:

| Offset | Size | Contents |
|---|---|---|
| 0 | 4 | `WALT` |
| 4 | 1 | version, 1 |
| 5 | 1 | pixel format |
| 6 | 2 | width |
| 8 | 2 | height |
| 10 | 6 | not used by the readers |

The pixels follow, row by row from the top, each row from the left.

| Pixel format | Bytes per pixel | Pixel |
|---|---|---|
| 0 | 4 | red, green, blue, alpha, one byte each |
| 1 | 2 | from the highest bit: 5 red, 6 green, 5 blue |
| 2 | 2 | from the highest bit: 5 red, 5 green, 5 blue, 1 alpha |
| 3 | 2 | from the highest bit: 4 red, 4 green, 4 blue, 4 alpha |

wmwpy's authors had no files of formats 1 and 2 to test.

## Open questions and notes

- Waltex Extractor rounds odd widths up to a power of two, and changes width and height in some files of format 3. wmwpy does neither.
- There can be more data after the pixels.
- The game keeps settings for its textures in `Data/TextureSettings.xml`.

## Sources

- Date: [Wikipedia](https://en.wikipedia.org/wiki/Where%27s_My_Water%3F)
- [`waltex.py`](https://github.com/wmw-modding/wmwpy/blob/8488c73f89fdf6e1b7c39d31d2485bc17c9ea476/src/wmwpy/utils/waltex.py)
- [`main.py`](https://github.com/E12Dragon/Waltex-Extractor/blob/1a746836e39c6cc25d1450a87074f55f2aa076e3/main.py)
- [TrID's list](https://mark0.net/soft-trid-deflist-w.html)
- Platforms: the file list of the [archive of the series](https://archive.org/details/wmw-archive)
