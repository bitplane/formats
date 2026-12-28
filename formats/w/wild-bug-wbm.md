---
id: wild-bug-wbm
name: "Wild Bug WBM picture"
also_known_as: ["WPX"]
kinds: ["raster"]
extensions: ["wbm"]
mime_types: []
platforms: ["Windows"]
developers: ["Wild Bug"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# Wild Bug WBM picture

A packed picture from visual novels of the Japanese maker Wild Bug. The file is a small container with separate parts for the size, the pixels, the palette and the transparency.

## How to recognise it

The file starts with `WPX`, the byte 1A and `BMP`.

## Versions and variants

The packing changed over time. The newest form is described below. GARbro finds two older ones by trying.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all forms |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the newest form into PNG, with 8, 24 or 32 bits; it leaves out the palette, so 8-bit pictures come out grey |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageWBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/WildBug/ImageWBM.cs): all forms
- arc_unpacker, [`wbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wbm_image_decoder.cc) and [`wpx/decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wpx/decoder.cc): the container and the packing
- arc_unpacker, [`transcription.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wpx/transcription.cc) and [`retrieval.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wpx/retrieval.cc): plain bytes and copies in the packed stream

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the maker and for the titles of several of its games. A web search found no site of the maker.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `WPX` 1A |
| 0x04 | 3 | `BMP` |
| 0x0C | 1 | 1 |
| 0x0E | 1 | number of parts |
| 0x0F | 1 | size of an entry: 16 |
| 0x10 | | one entry per part |

An entry has a byte with the kind, a byte with the packing, two bytes not known, and three 4-byte numbers: place, length after unpacking and packed length. If the packed length is 0 or bit 7 of the packing byte is set, the part is plain.

| Kind | Contents |
|---|---|
| 0x10 | size: width at 4, height at 6 (2 bytes each), bits per pixel at 12 (1 byte) |
| 0x11 | pixels: 8, 16 (5 bits per colour), 24 or 32 bits |
| 0x12 | palette: red, green, blue |
| 0x13 | transparency, one byte per pixel |

Rows are filled up to a multiple of 4 bytes, and the top row comes first.

**Packing.** One stream holds single bits, read from the highest, and whole bytes in between. The first pixel is plain, filled up to 4 bytes. If bit 1 or bit 2 of the packing byte is set, the lengths of 256 Huffman codes follow in 128 bytes, 4 bits each, low half first. The codes themselves come after that in the bit stream, one for each value whose length isn't 0. Then come the items:

- **Bit 1:** one byte. It is plain if the packing byte has neither bit 1 nor bit 2. With bit 1 it is a Huffman code for the byte. With bit 2 the code gives a place in a list, and the byte there moves to the front of that list. There are 256 lists, chosen by the same byte of the pixel before. List i starts as 255 − i, 254 − i and so on, going round after 0.
- **Bit 0:** a copy. If bit 0 of the packing byte is set, another bit follows. If it is 1, a third bit says how the distance is stored: 1 means one byte and a length of 2, 0 means two bytes and a length of 3. The stored value is one less than the distance, so 0 is the byte just before. In all other cases three bits, the highest first, choose one of eight fixed distances, and the length is 1, or 2 in an 8-bit picture.
- After a copy, a 1 bit means that the length stays. Otherwise that 0 is the first of n zero bits, which are followed by a 1 and n more bits. Read the 1 and the n bits as one number, subtract 1 and add it to the length.

The fixed distances, with p for the bytes of a pixel and s for the length of a filled-up row, are p, 2p, 3p, s − p, s, s + p, s + 2p and 2s. If 5p is at least s, they are p to 8p instead. The palette is unpacked in the same way with p = 3 and s = 48, and the transparency with p = 1. With bit 3 of the packing byte there is no third bit, and a stored distance always has one byte.

**Older forms.** In the first older form there is no 2-byte distance and no third bit, and the bit that chooses between fixed and stored distances has the opposite sense: 1 is a fixed distance, 0 a stored byte. The oldest form is the same, but the first bit of an item is turned round too: 0 is one byte and 1 is a copy. In the oldest form the fixed distances also have another order: s, 2s, 2p, s + 2p, p, 3p, s − p, s + p. If 5p is at least s, the order is 5p, 8p, 2p, 7p, p, 3p, 4p, 6p. GARbro changes nothing but the first bit and this order when bit 3 of the packing byte is set.

## Open questions and notes

- GARbro tells the forms apart by unpacking with the newest first and going back when that fails.

## Sources

- Date: no source
- [GARbro, `ImageWBM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/WildBug/ImageWBM.cs)
- [`wbm_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wbm_image_decoder.cc)
- [`wpx/decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wpx/decoder.cc)
- [`transcription.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wpx/transcription.cc)
- [`retrieval.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/wild_bug/wpx/retrieval.cc)
