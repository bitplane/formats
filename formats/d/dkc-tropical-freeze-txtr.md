---
id: dkc-tropical-freeze-txtr
name: "TXTR (Donkey Kong Country: Tropical Freeze)"
also_known_as: []
kinds: ["texture"]
extensions: ["txtr"]
mime_types: []
platforms: ["Wii U", "Nintendo Switch"]
developers: ["Retro Studios"]
first_released: "<=2014"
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

# TXTR (Donkey Kong Country: Tropical Freeze)

The textures of Donkey Kong Country: Tropical Freeze. The file is a form with two chunks, the header and the pixels. The game keeps it in a package, and the pixels can be packed there. How to unpack them isn't said in the file but in the list of the package.

## How to recognise it

Begins with the text `RFRM`, with `TXTR` at offset 20.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows and exports the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TXTR](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/games/dkctf/txtr.md), [forms and chunks](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/games/dkctf/types.md) and [packing](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/games/dkctf/compression.md) in kinnay's Nintendo file formats
- Switch Toolbox, [`TXTR.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/DKCTF/FileData/TXTR.cs), [`CTexture.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/DKCTF/CTexture.cs) and [`IOFileExtension.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/DKCTF/FileData/IOFileExtension.cs)

## Samples

None recorded yet.

## Original software

- [Donkey Kong Country: Tropical Freeze](https://archive.org/details/donkey-kong-country-tropical-freeze-0005000010137-f-00) (Wii U). Its page calls it uncompressed. It was not opened for this page.

## Related formats

None known.

## Technical specification

The high byte comes first on both consoles. The file begins with `RFRM`, the size of the data (8 bytes), 8 zero bytes, `TXTR`, and two versions of 4 bytes: 14 and 14 on the Wii U, 15 and 16 on the Switch.

Each chunk begins with its name, the size of the data (8 bytes), a version (4) and the place of the data (8), counted from the end of these 24 bytes and usually 0.

**`HEAD`**, with numbers of 4 bytes: kind of texture (1 is flat, 3 a cube), format, width, height, depth, tile mode, swizzle, number of mipmaps, and the size of each mipmap. Then come 8 bytes for the sampler: flags (4), filter, and how the texture goes on past its edge in three directions.

**`GPU `** holds the pixels in the tiles of the console.

| Format | Pixels |
|---|---|
| 0 | 8 bits |
| 12, 13 | red, green, blue and alpha of 8 bits, plain and sRGB |
| 14 | the same with floating point numbers of 16 bits |
| 20 to 25 | BC1, BC2, BC3, each plain and sRGB |
| 26 to 29 | BC4, BC5, each without and with sign |
| 30 | 11, 11 and 10 bits in floating point |
| 41 | 10, 10, 10, 2 |
| 53 to 66 | ASTC from 4x4 to 12x12 |
| 67 to 80 | the same as sRGB |

The first page above has the full list up to 80.

**Packed pixels.** The list of the package says where the packed data is and how large it is before and after. The data begins with a byte for the method and 3 unused bytes: 0 is not packed, 1 to 3 are LZSS, 4 to 6 the same with arithmetic coding on top, 13 is zlib.

LZSS works in units of 1, 2 or 4 bytes for methods 1, 2 and 3. A byte with 8 flags comes first, highest bit first. 0 means one unit as it is. 1 means a copy, in 2 bytes with the high byte first: the top 4 bits plus 3, 2 or 1 (for units of 1, 2 or 4 bytes) are the length, and the lower 12 bits are the distance back from the end of what is written. Both count in units.

## Open questions and notes

- For format 32 the first page has 8 and 8 bits, but Switch Toolbox 16 and 16 in floating point. At 33 the first page has the kind with sign, Switch Toolbox the one without.
- Switch Toolbox also has formats 81 to 84 (BC6H and BC7) and a list with other fields. Its notes say they are for a game with the short name MPR.

## Sources

- Date: <https://en.wikipedia.org/wiki/Donkey_Kong_Country:_Tropical_Freeze>
- [TXTR](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/games/dkctf/txtr.md)
- [forms and chunks](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/games/dkctf/types.md)
- [packing](https://github.com/kinnay/Nintendo-File-Formats/blob/67b9f0515c5bae2cedd8e38637a09852285ef940/src/games/dkctf/compression.md)
- [`TXTR.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/DKCTF/FileData/TXTR.cs)
- [`CTexture.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/DKCTF/CTexture.cs)
- [`IOFileExtension.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/DKCTF/FileData/IOFileExtension.cs)
- Maker: <https://en.wikipedia.org/wiki/Donkey_Kong_Country:_Tropical_Freeze>
