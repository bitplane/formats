---
id: mu-online-textures
name: "MU Online textures (OZJ, OZT, OZB)"
also_known_as: ["OZJ", "OZT", "OZB", "OZP", "MMK"]
kinds: ["texture"]
extensions: ["ozj", "ozt", "ozb", "ozp", "mmk"]
mime_types: []
platforms: ["Windows"]
developers: ["Webzen"]
first_released: "2001"
date_basis: "sourced: release of the game, Wikipedia"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# MU Online textures (OZJ, OZT, OZB)

Textures of the online game MU Online. They are ordinary JPEG, TGA, BMP, PNG and GIF pictures with some bytes added or changed at the start, so that normal programs can't open them.

## How to recognise it

- **OZJ:** a JPEG file (`FF D8 FF`) starts at byte 24
- **OZB:** `BM`, then after 2 more bytes `BM` again
- **OZP:** the first 4 bytes of a PNG file twice
- **MMK:** `MMKTMT` where a GIF file has `GIF89a`
- **OZT:** no mark. Byte 20 is the number of bits per pixel, normally 32

## Versions and variants

| Ending | Really is | Used for |
|---|---|---|
| `.ozj` | JPEG with 24 bytes in front | textures without transparency |
| `.ozt` | TGA with 4 bytes in front | textures with transparency |
| `.ozb` | BMP with 4 bytes in front | light maps (24 bits) and height maps (8 bits) |
| `.ozp` | PNG with 4 bytes in front | |
| `.mmk` | GIF with another name | |

`.ozd` files hold encrypted DDS textures, and `.ozg` files are encrypted as well.

## What opens it

| Program | What it does |
|---|---|
| [mu-file-viewer](https://github.com/beater-studios/mu-file-viewer/blob/29191601c8ee438717f6869874b55cd7eb9a211c/js/oz-parser.js) | viewer that runs in a web browser |
| [muonline-bmd-viewer](https://github.com/xulek/muonline-bmd-viewer/tree/3f11bf89f3702261174d8efa1436d56a15c7d97a) | viewer for the game's models and textures; some of its changes are marked as written with an AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [OZJReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/Texture/OZJReader.cs), [OZTReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/Texture/OZTReader.cs), [OZPReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/Texture/OZPReader.cs) and [OZBReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/OZB/OZBReader.cs) of muonline, a new client for the game
- [oz-parser.js](https://github.com/beater-studios/mu-file-viewer/blob/29191601c8ee438717f6869874b55cd7eb9a211c/js/oz-parser.js) of mu-file-viewer

## Samples

None recorded yet.

## Original software

- MU Online

## Related formats

- [JPEG](../j/jpeg.md), [TGA](../t/tga.md), [BMP](../b/bmp.md), [PNG](../p/png.md), [GIF](../g/gif.md): the formats inside

## Technical specification

Numbers have the low byte first.

**OZJ:** 24 bytes, then a whole JPEG file. The first 24 bytes look like a copy of the start of the JPEG. In muonline byte 17 says how the rows run: if it is 0, the picture is stored upside down and has to be flipped after decoding. Some files named `.ozj` are really TGA pictures.

**OZT:**

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | extra bytes |
| 4 | 12 | start of the TGA header |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 1 | bits per pixel, 32 |
| 21 | 1 | last byte of the TGA header |
| 22 | | pixels: blue, green, red, alpha; the bottom row first; not packed |

**OZB:** 4 extra bytes, then the BMP file. The extra bytes begin with `BM`. Height maps have 256 × 256 pixels with 8 bits, and the grey value is the height. muonline also accepts a height map that has no `BM` at all, such as one filled with zeros, if its size is exactly 66,620 bytes; it then takes the last 65,536 bytes as the heights.

**OZP:** the first 4 bytes of the PNG file, then the whole PNG file.

**MMK:** a GIF file whose first 6 bytes, `GIF89a`, are replaced by `MMKTMT`.

## Open questions and notes

- The readers find the JPEG in different ways: muonline starts at byte 24, mu-file-viewer searches for `FF D8 FF` from byte 16 on. mu-file-viewer doesn't flip the picture.
- mu-file-viewer also accepts OZT files with 24 bits per pixel; muonline doesn't. Only mu-file-viewer knows MMK.
- None of these readers is from the maker of the game.

## Sources

- Date: [Wikipedia: MU Online](https://en.wikipedia.org/wiki/MU_Online)
- [OZJReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/Texture/OZJReader.cs)
- [OZTReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/Texture/OZTReader.cs)
- [OZPReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/Texture/OZPReader.cs)
- [OZBReader.cs](https://github.com/xulek/muonline/blob/d6da19d5c7f5953bd6792c855e5f073cc2f98e35/Client.Data/OZB/OZBReader.cs)
- [oz-parser.js](https://github.com/beater-studios/mu-file-viewer/blob/29191601c8ee438717f6869874b55cd7eb9a211c/js/oz-parser.js)
