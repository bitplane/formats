---
id: fitbit-txi
name: "Fitbit TXI image"
also_known_as: ["TXI"]
kinds: ["raster"]
extensions: ["txi"]
mime_types: []
platforms: ["smartwatches"]
developers: ["Fitbit"]
first_released: "<=2018"
date_basis: "sourced limit: [npm](https://registry.npmjs.org/@fitbit/image-codec-txi)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["second reader", "date", "specification"]
---

# Fitbit TXI image

Raster format of some Fitbit devices. The maker's encoder turns bare pixels into TXI. The pixels are stored in one of six orders of bits, either plain or with a simple run-length packing.

## How to recognise it

- The first four bytes are `74 78 69 0A`, the text `txi` and a line feed.
- The next four bytes are `28 00 00 20`.
- The last four bytes of the 40-byte header, from offset 36, are `EF BE AD DE`.

## Versions and variants

Pixels can be 1, 2, 3 or 4 bytes long, and each kind can be packed or not packed. The table is in the specification.

## What opens it

| Program | What it does |
|---|---|
| [image-codec-txi](https://github.com/Fitbit/image-codec-txi/blob/06cb674571ea241515f55b4eecc9521d877bcb5d/README.md) (TypeScript, BSD licence) | Fitbit's own encoder. It writes TXI from bare RGBA pixels; it has no decoder. |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [encoder.ts](https://github.com/Fitbit/image-codec-txi/blob/06cb674571ea241515f55b4eecc9521d877bcb5d/src/encoder.ts), [RunLengthEncoder.ts](https://github.com/Fitbit/image-codec-txi/blob/06cb674571ea241515f55b4eecc9521d877bcb5d/src/RunLengthEncoder.ts) and [types.ts](https://github.com/Fitbit/image-codec-txi/blob/06cb674571ea241515f55b4eecc9521d877bcb5d/src/types.ts) are the maker's own source.
- The [npm record](https://registry.npmjs.org/@fitbit/image-codec-txi) of the package gives the date of its first version, 22 August 2018.

## Samples

None recorded yet.

## Original software

The encoder above, which Fitbit published for its developers.

## Related formats

None known.

## Technical specification

All numbers are 32 bits, low byte first.

| Offset | Meaning |
|---|---|
| 0 | `0A697874h`, the signature |
| 4 | `20000028h`, the version. The low byte is also the length of the header, 40 |
| 8 | Length of the picture data in bytes |
| 12 | 0, the place of the picture data counted from the end of the header |
| 16 | Pixel format, see below |
| 20 | 0 when the data is packed, 1 when it is not |
| 24 | Width in pixels |
| 28 | Height in pixels |
| 32 | Length of the picture data once more |
| 36 | `DEADBEEFh`, end of the header |

The picture data follows at offset 40.

**Pixel formats**

| Value | Name | Bytes per pixel | Content, first byte first |
|---|---|---|---|
| `00080008h` | A8 | 1 | One value. The encoder takes it from the red channel |
| `01100565h` | BGR565 | 2 | `gggbbbbb`, `rrrrrggg` |
| `01208888h` | BGRA8888 | 4 | blue, green, red, alpha |
| `02104444h` | ABGR4444 | 2 | `bbbbaaaa`, `rrrrgggg` |
| `02186666h` | ABGR6666 | 3 | `bbaaaaaa`, `ggggbbbb`, `rrrrrrgg` |
| `02208888h` | ABGR8888 | 4 | alpha, blue, green, red |

The bits are written with the highest bit on the left. In the two- and three-byte formats the bytes together are one number with the low byte first: in BGR565 red is in the top five bits, in ABGR4444 and ABGR6666 red is at the top and alpha at the bottom.

When the data is packed, `10000000h` is added to the value. For full 32-bit colour the encoder uses BGRA8888 without packing and ABGR8888 with packing. In ABGR4444 and ABGR6666 a pixel that is fully transparent is written as zero bytes, so its colour is lost. A channel with fewer bits is computed as (value × largest value + 127) / 255, without the remainder.

**Data that is not packed.** Rows run from top to bottom and pixels from left to right. After each row its last pixel is written a second time, and then zero bytes follow until the length is a multiple of four. After the last row that row is written once more. The data therefore holds one column and one row more than the width and height say.

**Packed data.** There is no extra column, no extra row and no filling. The data is a chain of sections, each with a head byte. The low seven bits of the head byte are a number of pixels, 1 to 127. If the high bit is set, one pixel follows and is repeated that many times; if it is clear, that many pixels follow. The encoder treats the picture as one long line, so a section can run on into the next row.

## Open questions and notes

- The source doesn't say what the extra row and column are for. They would suit a display that mixes neighbouring pixels when it scales a picture, but that is a guess.
- The encoder's `auto` setting takes the packed form unless it is longer than the plain form can be.
- A search of GitHub for a second reader by the name of the format found none. The code search was not used.
- Still to find: first device that used it
- Still to find: statement which devices read which pixel format

## Sources

- [encoder.ts](https://github.com/Fitbit/image-codec-txi/blob/06cb674571ea241515f55b4eecc9521d877bcb5d/src/encoder.ts)
- [RunLengthEncoder.ts](https://github.com/Fitbit/image-codec-txi/blob/06cb674571ea241515f55b4eecc9521d877bcb5d/src/RunLengthEncoder.ts)
- [types.ts](https://github.com/Fitbit/image-codec-txi/blob/06cb674571ea241515f55b4eecc9521d877bcb5d/src/types.ts)
- [npm record](https://registry.npmjs.org/@fitbit/image-codec-txi)
