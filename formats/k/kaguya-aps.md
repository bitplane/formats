---
id: kaguya-aps
name: "KaGuYa APS picture parts"
also_known_as: ["APS3"]
kinds: ["raster"]
extensions: ["aps", "parts", "ap3"]
mime_types: []
platforms: ["Windows"]
developers: ["Atelier Kaguya"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# KaGuYa APS picture parts

A picture made of parts, from the KaGuYa engine of the Japanese maker Atelier Kaguya. A list gives the name and the rectangle of each part. One whole picture in the [AP](../k/kaguya-ap.md) format follows, usually packed.

## How to recognise it

The newer kind starts with the byte 0x04 and the text `APS3`. The older kind has no signature: it starts with a 16-bit number of names, and each name has its length in front.

## Versions and variants

- **With `APS3`:** short records with a number and a name.
- **Without a signature:** two lists with longer records.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the whole picture of both kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | shows the whole picture of the `APS3` kind |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | lists `.aps` and `.parts` among its files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAPS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ImageAPS.cs); its unpacker is `LzReader` in [`ArcKaguya.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcKaguya.cs)
- [arc_unpacker, `aps3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kaguya/aps3_image_decoder.cc)
- [Crass, `KaGuYa.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/KaGuYa/KaGuYa.cpp): dated January 2008

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Dungeon Crusaderz, Magical Witch Academy and other games by Atelier Kaguya. No game with this format is linked yet. The web archive has no program from the maker's site, at-kaguya.com.

## Related formats

- [KaGuYa AP picture](../k/kaguya-ap.md): the picture inside
- [KaGuYa animation (ANM and PLT)](../k/kaguya-anm.md): the animations of the same engine

## Technical specification

Numbers have the low byte first.

**`APS3`:** after the five bytes 0x04, `APS3` comes the number of parts (4 bytes). Each part has:

| Size | Meaning |
|---|---|
| 4 | number of the part |
| 1 | length of the name |
| n | name |
| 16 | left, top, right, bottom, 4 bytes each |
| 12 | meaning not known |

Then comes the number of bytes that are left in the file (4 bytes), and after it the picture block.

**Without a signature:**

1. A 16-bit number of names; each has a 4-byte length and its bytes.
2. A 16-bit number of parts. Each has a 4-byte length and a name, 12 unknown bytes, left, top, right and bottom (4 bytes each), and 40 unknown bytes.
3. The picture block.

**Picture block:** a 16-bit number says how it is packed.

| Value | What follows |
|---|---|
| 0 | the size (4 bytes) and a plain [AP](../k/kaguya-ap.md) file |
| 1 | the packed size and the unpacked size (4 bytes each), then an AP file packed with LZSS |

The LZSS data are read as bits from the top bit. A 1 bit is followed by a plain byte. A 0 bit is followed by a 12-bit place in the window and a 4-bit length, to which 2 is added. The window has 4,096 bytes, is filled with zeroes at the start, and is written from place 1 on. The place counts from the start of the window; place 0 ends the data.

## Open questions and notes

- GARbro only uses the rectangles to find the size of the whole; no reader cuts the picture into its parts. How the program puts the parts together isn't described.

## Sources

- [GARbro, `ImageAPS.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ImageAPS.cs)
- [`ArcKaguya.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcKaguya.cs)
- [arc_unpacker, `aps3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kaguya/aps3_image_decoder.cc)
- [Crass, `KaGuYa.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/KaGuYa/KaGuYa.cpp)
