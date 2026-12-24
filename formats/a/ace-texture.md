---
id: ace-texture
name: "ACE texture (Microsoft Train Simulator)"
also_known_as: []
kinds: ["texture"]
extensions: ["ace"]
mime_types: []
platforms: ["Windows"]
developers: ["Kuju Entertainment", "Microsoft"]
first_released: "2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["aceTexture"]
opened_by: "open tool"
status: researched
needs: []
---

# ACE texture (Microsoft Train Simulator)

The texture format of Microsoft Train Simulator (2001), made by Kuju Entertainment. The open source simulator Open Rails uses the same files.

## How to recognise it

The file begins with `SIMISA@@@@@@@@@@` when it is not compressed, or `SIMISA@F`, four more bytes and `@@@@` when it is. After that, unpacked, comes `01 00 00 00`. The extension is `.ace`, which is also used by ACE archives and by [Aces200](../a/aces200.md) pictures.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `SIMISA@@` | 2001 | Not compressed | [Open Rails](https://raw.githubusercontent.com/openrails/openrails/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Formats.Msts/AceFile.cs) |
| `SIMISA@F` | 2001 | Everything after the header is compressed with zlib | as above |

## What opens it

| Program | What it does |
|---|---|
| Open Rails (C#, open source) | reads the pictures with mipmaps, masks and alpha; its table covers 16-bit colour, DXT1, DXT3 and DXT5 |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Open Rails: `AceFile.cs`](https://github.com/openrails/openrails/blob/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Formats.Msts/AceFile.cs), a readable description of the layout

## Samples

- [dexvert samples: aceTexture](https://sembiance.com/fileFormatSamples/image/aceTexture/)

## Original software

- [Microsoft Train Simulator](https://en.wikipedia.org/wiki/Microsoft_Train_Simulator) (Windows, 2001) reads the files. What tool Kuju made them with was not found.

## Related formats

None recorded yet.

## Technical specification

From Open Rails' loader. Numbers are little-endian.

- 16 bytes: `SIMISA@@@@@@@@@@`, or `SIMISA@F`, the unpacked size in 4 bytes, and `@@@@`; in the second case a zlib stream holds the rest
- 4 bytes: `01 00 00 00`
- 4 bytes each: options, width, height, surface format, number of channels
- 128 bytes the loader skips
- for each channel: its size in bits (1 or 8) and its type (2 mask, 3 red, 4 green, 5 blue, 6 alpha), 8 bytes each
- a table of offsets, 4 bytes each, which the loader skips: one for each row of every size, or in the graphics card's form one for each size
- the picture data, from the largest size to the smallest

Option `01` means mipmaps are present, and the picture must then be square with a side that is a power of two. Option `10` (hexadecimal) means the data is in the graphics card's own format, named by the surface format: `0E` BGR 565, `10` BGRA 5551, `11` BGRA 4444, `12` DXT1, `14` DXT3, `16` DXT5. In that form each size begins with its length in bytes (4 bytes). Sizes under 4 × 4 pixels are not in the file. Otherwise each row holds the channels one after another in the order of the list, 8 bits per sample, or 1 bit for a mask, with the highest bit on the left and the row filled up to a whole byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_Train_Simulator>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 18
- [Open Rails: `AceFile.cs`](https://raw.githubusercontent.com/openrails/openrails/5a5d37013096c8777b61d483930c7891f1eb36c8/Source/Orts.Formats.Msts/AceFile.cs)
