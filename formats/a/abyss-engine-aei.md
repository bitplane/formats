---
id: abyss-engine-aei
name: "Abyss Engine AEI"
also_known_as: ["Abyss Engine Image"]
kinds: ["texture"]
extensions: ["aei"]
mime_types: []
platforms: []
developers: ["Fishlabs"]
first_released: "~2009"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["abyssEngineImageFormat"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Abyss Engine AEI

Texture files from the Abyss Engine, which Fishlabs used for its Galaxy on Fire games. One file holds one large picture, a list of the rectangles that cut it into separate textures, and sometimes the letters of a font. The compression depends on the platform the game was made for.

## How to recognise it

The file begins `41 45 69 6D 61 67 65 00` (`AEimage` and a zero byte). The extension is `.aei`.

## Versions and variants

The byte after the signature names the compression. AEPi lists these:

| Value | Compression |
|---|---|
| `01`, `03` | none |
| `81`, `C2` | none, cube map |
| `0D`, `10` | PVRTC, 2 and 4 bits per pixel |
| `11` | ATC |
| `17`, `40` | ETC2, ETC1 |
| `20`, `21`, `24` | DXT1, DXT3, DXT5 |

Adding 2 to the value means smaller copies (mipmaps) follow.

## What opens it

| Program | What it does |
|---|---|
| AEPi (Python, open source) | reads and writes; takes the file apart into its separate textures |
| wuimg | reads only type `01` (no compression) with no texture list |
| AEIEditor (closed, Windows, by CatLabs) | converts between PNG and AEI, by AEPi's account |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AEPi source](https://github.com/Trimatix/AEPi), the fullest description found

## Samples

- [dexvert samples: abyssEngineImageFormat](https://sembiance.com/fileFormatSamples/image/abyssEngineImageFormat/)

## Original software

None recorded yet.

## Related formats

- [Galaxy on Fire and Fishlabs](https://en.wikipedia.org/wiki/Fishlabs) on Wikipedia

## Technical specification

From AEPi's source. Numbers are little-endian.

- 8 bytes: `AEimage` and a zero byte
- 1 byte: compression, as above
- 2 bytes each: width, height, number of textures
- for each texture: x, y, width, height, 2 bytes each
- for compressed files, 4 bytes: length of the picture data
- the picture data; for files that aren't compressed, 4 × width × height bytes
- 2 bytes: number of fonts; for each, the number of letters (2 bytes), then all the letters (UTF-16, 2 bytes each), then a rectangle for each letter (x, y, width, height)
- 1 byte, which may be missing: compression quality

## Open questions and notes

- wuimg takes the number of textures for two fixed zero bytes, and marks them with question marks in its source.
- The date is that of Galaxy on Fire 2 (2009). Whether earlier games used the format was not found.

## Sources

- Date: no source
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- [AEPi: `constants.py`](https://raw.githubusercontent.com/Trimatix/AEPi/7acecbf2d495bb1781fac5a8da18e9ddaf3d416c/src/AEPi/constants.py) and [`AEI.py`](https://raw.githubusercontent.com/Trimatix/AEPi/7acecbf2d495bb1781fac5a8da18e9ddaf3d416c/src/AEPi/image/AEI.py)
- [Wikipedia: Fishlabs](https://en.wikipedia.org/wiki/Fishlabs)
