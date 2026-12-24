---
id: trezor-toif
name: "Trezor Optimized Image Format"
also_known_as: ["TOIF", "TOI"]
kinds: ["raster", "icon or cursor"]
extensions: ["toif"]
mime_types: []
platforms: ["Trezor hardware wallets"]
developers: ["Trezor"]
first_released: ""
date_basis: "no source"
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

# Trezor Optimized Image Format

Small pictures and icons for the screens of Trezor hardware wallets. A short header is followed by packed pixels, either in 16-bit colour or in 16 greys.

## How to recognise it

The file starts with `TOI` and one letter: `f`, `F`, `g` or `G`. The extension is `.toif`.

## Versions and variants

| Letter | Pixels |
|---|---|
| `f` | RGB565, big-endian |
| `F` | RGB565, little-endian |
| `g` | 4-bit grey, left pixel in the high half of the byte |
| `G` | 4-bit grey, left pixel in the low half of the byte |

Trezor's tool writes `F` and `G` unless told otherwise, and calls the other two legacy. The firmware wants its icons in `G`.

## What opens it

| Program | What it does |
|---|---|
| [trezorlib](https://github.com/trezor/trezor-firmware) (open source, Python) | reads and writes all four kinds |
| Trezor firmware | draws them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Trezor: TOIF](https://github.com/trezor/trezor-firmware/blob/945ba2951c463d5980da2a1d5663c5629a226dfb/docs/misc/toif.md): header, pixels and compression. It has one wrong offset, given below

## Samples

None recorded yet.

## Original software

- [trezor-firmware](https://github.com/trezor/trezor-firmware) (open source)

## Related formats

None recorded yet.

## Technical specification

The numbers in the header are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `TOI` |
| 3 | 1 | the letter for the kind of pixels |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 4 | length of the packed data |
| 12 | | packed data, to the end of the file |

Trezor's document gives 10 as the start of the data. That cannot be, as the length field ends at 12. The firmware's reader uses 12.

The data is a plain DEFLATE stream, without the zlib header, made with a window of 10 bits (1,024 bytes).

Unpacked, the pixels run row by row. In the colour kinds red has the top 5 bits, green the next 6 and blue the last 5. In the grey kinds 0 is black, and a row with an odd width is filled up to a whole byte. There is no palette and no transparency. Trezor's tool puts a picture with transparency on a black background before it stores it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Trezor: `toif.md`](https://github.com/trezor/trezor-firmware/blob/945ba2951c463d5980da2a1d5663c5629a226dfb/docs/misc/toif.md)
- [Trezor: `toif.py`](https://github.com/trezor/trezor-firmware/blob/945ba2951c463d5980da2a1d5663c5629a226dfb/python/src/trezorlib/toif.py)
- [Trezor: `toif.rs`](https://github.com/trezor/trezor-firmware/blob/945ba2951c463d5980da2a1d5663c5629a226dfb/core/embed/rust/src/ui/display/toif.rs)
