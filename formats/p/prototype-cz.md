---
id: prototype-cz
name: "LucaSystem CZ picture"
also_known_as: ["CZ0", "CZ1", "CZ2", "CZ3", "CZ4"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["cz", "cz0", "cz1", "cz3", "cz4"]
mime_types: []
platforms: ["Windows", "Nintendo Switch", "PlayStation Vita"]
developers: ["Prototype"]
first_released: "<=2018"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# LucaSystem CZ picture

The pictures of LucaSystem, the engine that the Japanese maker Prototype uses for its console versions of visual novels and for some versions for Windows. GARbro lists it under the name of the maker Key, whose games Prototype has brought to other machines. Five kinds share a header; four of them are packed with LZW.

## How to recognise it

The file starts with `CZ`, a digit from 0 to 4 and a zero byte. The width is at 8, the height at 10.

## Versions and variants

| Start | Pixels |
|---|---|
| `CZ0` | not packed |
| `CZ1` | packed; colour numbers with a palette, or whole colours |
| `CZ2` | packed; used for the letters of fonts |
| `CZ3` | packed; each row holds the difference to the row above |
| `CZ4` | like `CZ3`, with the alpha values after the colours |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all five |
| [LuckSystem](https://github.com/wetor/LuckSystem) | turns all five into PNG and back |
| [LucaSystemTools](https://github.com/wetor/LucaSystemTools) | the older tool of the same author; its `CZ2` reader is marked as not finished |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LuckSystem, `czimage/cz.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz.go), [`cz0.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz0.go), [`cz1.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz1.go), [`cz2.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz2.go), [`cz3.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz3.go), [`cz4.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz4.go), [`imagefix.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/imagefix.go) for the rows and [`lzw.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/lzw.go) for the packing
- [LucaSystemTools, `CZ0Parser.cs`](https://github.com/wetor/LucaSystemTools/blob/d84738a787619b77d5b8e49007b16ddbc0c6a74b/LucaSystemTools/LucaSystemTools/CZ0Parser.cs): its first lines name marcussacana and January 2018; [`CZParserBase.cs`](https://github.com/wetor/LucaSystemTools/blob/d84738a787619b77d5b8e49007b16ddbc0c6a74b/LucaSystemTools/LucaSystemTools/CZParserBase.cs) has the parts of the packed data
- [GARbro, `ImageCZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Key/ImageCZ.cs)

## Samples

None recorded yet.

## Original software

- [Air](https://archive.org/details/air-japan) (Prototype, 2007, PlayStation Portable)
- [Clannad: Hikari Mimamoru Sakamichi de, second part](https://archive.org/details/clannad-hikari-mimamoru-sakamichi-de-gekan) (Prototype, 2010, PlayStation Portable)
- [Tomoyo After](https://archive.org/details/its-a-wonderful-life-tomoyo-after-its-a-wonderful-life) (Prototype, 2010, Xbox 360)

These are console versions by Prototype. Whether they have files of this kind isn't known.

## Related formats

- [RealLive PDT / G00](../r/reallive-pdt-g00.md): the pictures of the engine that Key's games for Windows use

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CZ`, digit, zero |
| 0x04 | 4 | size of the header; what follows starts there |
| 0x08 | 2 | width |
| 0x0A | 2 | height |
| 0x0C | 2 | bits per pixel: 4, 8, 24 or 32 |
| 0x0E | 1 | LuckSystem calls it "Colorblock"; not used by the readers |

`CZ0`, `CZ3` and `CZ4` go on with these fields, named after LuckSystem. The header can be longer; 0x40 bytes is one size that is seen.

| Offset | Size | Meaning |
|---|---|---|
| 0x0F | 1 | flag |
| 0x10 | 4 | x and y, 2 bytes each |
| 0x14 | 4 | a width and a height |
| 0x18 | 4 | a second width and height |

**Palette:** with 4 or 8 bits per pixel, 16 or 256 colours of four bytes stand after the header. LuckSystem takes them as blue, green, red, alpha. GARbro takes them as red, green, blue, alpha.

**Pixels:** 32-bit pixels are red, green, blue, alpha, and 24-bit pixels red, green, blue. With 4 bits per pixel the low half of a byte comes first. The top row comes first.

**Packed data (`CZ1` to `CZ4`):** a number of parts (4 bytes), then for each part its packed size and its unpacked size (4 bytes each), then the parts. In `CZ1`, `CZ3` and `CZ4` the packed size counts 16-bit codes. In `CZ2` it counts bytes.

Each part is packed with LZW and starts with a fresh table. Codes 0 to 255 are the plain bytes, and there are no codes to clear the table or to end. The numbers of new entries are one higher than in ordinary LZW: the entry made from the first two codes is 257, not 256. Number 256 is used up when the first code is read. LuckSystem puts the first byte there, twice (in `CZ2` a zero and the first byte); GARbro has no use for it. The codes have 16 bits. In `CZ2`, after LuckSystem, a bit says whether a code of 15 bits (0) or of 18 bits (1) follows. Bits are read from the lowest bit of each byte, and the lowest bit of a code comes first.

**Rows (`CZ3` and `CZ4`):** the picture is cut into three bands of (height + 2) / 3 rows. The first row of a band is plain. In every other row each byte is the difference to the byte above.

**`CZ4`:** the unpacked data are the red, green and blue values of all pixels, and after them the alpha values of all pixels. The rows of each of the two are worked out by themselves.

## Open questions and notes

- **`CZ2`:** GARbro unpacks it like `CZ1` and then adds rows of whole 32-bit numbers. LuckSystem has the 15- and 18-bit codes and no work on the rows. LuckSystem's authors use their way to change the fonts of games.
- **Bits per pixel above 32:** the notes of LuckSystem name `CZ1` files with 248 at 0x0C. They are 8-bit pictures with a palette.

## Sources

- [LuckSystem, `czimage/cz.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz.go)
- [`cz0.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz0.go)
- [`cz1.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz1.go)
- [`cz2.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz2.go)
- [`cz3.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz3.go)
- [`cz4.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/cz4.go)
- [`imagefix.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/imagefix.go)
- [`lzw.go`](https://github.com/wetor/LuckSystem/blob/8146592658f61cd4016464fa67da6348c6bbc3af/czimage/lzw.go)
- [LucaSystemTools, `CZ0Parser.cs`](https://github.com/wetor/LucaSystemTools/blob/d84738a787619b77d5b8e49007b16ddbc0c6a74b/LucaSystemTools/LucaSystemTools/CZ0Parser.cs)
- [`CZParserBase.cs`](https://github.com/wetor/LucaSystemTools/blob/d84738a787619b77d5b8e49007b16ddbc0c6a74b/LucaSystemTools/LucaSystemTools/CZParserBase.cs)
- [GARbro, `ImageCZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Key/ImageCZ.cs)
