---
id: topcat-spd
name: "TopCat SPD picture"
also_known_as: ["SPDC", "SPD8", "SPD7"]
kinds: ["raster"]
extensions: ["spd"]
mime_types: []
platforms: ["Windows"]
developers: ["TopCat"]
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# TopCat SPD picture

A picture for the visual novel engine of the Japanese maker TopCat. Six methods cover packed colours, clear areas stored as runs, transparency, a coder that predicts each pixel from its neighbours, and a lightly scrambled JPEG.

## How to recognise it

The file starts with `SPDC`, `SPD8` or `SPD7`. In some files these four bytes are scrambled as well, see below.

## Versions and variants

| Method | Packing |
|---|---|
| 0, 0x100 | LZ, then runs of clear and solid pixels |
| 1 | LZ, plain pixels |
| 2, 0x102 | LZ, then runs with transparency |
| 0x101 | each pixel predicted from its neighbours |
| 0x103 | JPEG |

`SPD8` and `SPD7` differ from `SPDC` in how the runs are stored.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [extcd3](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/extcd3.html) | asmodean's tool; its `spdc2bmp` turned the pictures into bitmaps. It came with its source |
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/topcat-tcd3/src/spd.rs) | unpacks `SPDC` pictures with 24 bits |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VNTools-rs, `FORMATS.md`](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/topcat-tcd3/FORMATS.md): a written description of the engine's files, checked against its program: header, LZ, runs and the predictive coder
- [GARbro, `ImageSPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TopCat/ImageSPD.cs): all six methods and the three signatures
- [asmodean, extcd3](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/extcd3.html): what the tool does, and a list of products with dates from 2008

## Samples

None recorded yet.

## Original software

- [Zap! The Magic](https://archive.org/details/zap-the-magic), TopCat, 1996, free edition of 2008, Windows. Changed copy: patched to run on newer Windows and made to run without installing; no unchanged copy was found. Not checked that it holds this format

The maker's other games were not found on archive.org. The copies of its site in the Web Archive of December 2006 that were looked at have no download.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | signature |
| 0x04 | 4 | method (lower 16 bits) and bits per pixel (upper 16 bits): 24 or 32 |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 4 | k: length after unpacking |
| 0x14 | | data |

The number k is stored in clear, and the others are hidden with it. To read them, subtract (k × 16) AND 0xFFFF from the method, (k × 4) AND 0x137F from the width and (k ÷ 4) AND 0xF731 from the height. Where the signature is scrambled, the lowest and the third byte of k have been added to each of its bytes.

**LZ.** A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is a 2-byte number: its low 4 bits plus 3 are the length, and its upper 12 bits the distance back, where 1 is the byte just before. There is no window.

**Method 1.** The unpacked bytes are the pixels: blue, green, red, with the top row first.

**Runs, methods 0 and 0x100.** The unpacked block starts with the place of the colours in it. The number at 8 says whether the first run is clear (0) or solid. From 12 on there are 4-byte run lengths, clear and solid in turn. Runs count through the whole picture as one line. The colours are blue, green, red for the solid pixels only. In `SPD7` the place of the colours is at 4, the kind of the first run at 0 and the lengths start at 8.

**Runs with transparency, methods 2 and 0x102.** In `SPDC` the place of the colours is at 0, and 2-byte items start at 8. The low 14 bits of an item are the count and the top 2 bits the kind: 0 clear, 1 solid, 2 with one alpha byte per pixel right after the item. In `SPD8` (items from 8) and `SPD7` (items from 4) the items are bytes: 0 and n mean n + 1 clear pixels, 1 and n mean n + 1 solid ones, and any other value is one pixel with alpha 256 less the value.

**Predicted pixels, method 0x101.** Bits are read from the highest. The first pixel is plain: blue, green, red. Every other pixel starts with a code:

| Bits | The pixel is |
|---|---|
| 00, 01 | the one to the left |
| 100, 101 | the one above |
| 11000, 11001 | the one above to the left |
| 11010, 11011 | the one above to the right |
| 111 | new: 8 bits each of red, green, blue |

When the code ends with 1 (but isn't 111), a difference follows. It has three codes d1, d2, d3. Blue changes by d1, green by d1 + d2 and red by d1 + d3.

| Bits | Value |
|---|---|
| 01 | 0 |
| 100, 101, 110, 111 | +2, +1, −1, −2 |
| 00100 to 00111 | +4, +3, −3, −4 |
| 0001 and 3 bits | +8, +7, +6, +5, −5, −6, −7, −8 |
| 0000 and 4 bits | +16 down to +9, then −9 down to −16 |

**JPEG, method 0x103.** The data start with a 4-byte number, and the JPEG begins at 0x18. Its first 60 bytes are fifteen 4-byte numbers with 0x5769E10F added to each.

## Open questions and notes

- VNTools-rs says that the engine it studied has a second bit coder for methods 0x100 and 0x102, which that program's files don't use. GARbro and asmodean's tool read them as LZ.
- Kind 3 in the runs with transparency: solid in VNTools-rs, the same as 2 in GARbro.

## Sources

- [VNTools-rs, `FORMATS.md`](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/topcat-tcd3/FORMATS.md)
- [GARbro, `ImageSPD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/TopCat/ImageSPD.cs)
- [asmodean, extcd3](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/extcd3.html)
