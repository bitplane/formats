---
id: kaguya-anm
name: "KaGuYa animation (ANM and PLT)"
also_known_as: ["AN00", "AN10", "AN20", "AN21", "PL00", "PL10"]
kinds: ["animation"]
extensions: ["anm", "plt"]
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

# KaGuYa animation (ANM and PLT)

The frame animations of the KaGuYa engine of the Japanese maker Atelier Kaguya. A play list is followed by the frames, which are plain pixels in the older kinds. In the newer ones each frame is the packed difference to the one before.

## How to recognise it

The first four bytes are `AN00`, `AN10`, `AN20`, `AN21`, `PL00` or `PL10`.

## Versions and variants

| Start | Ending | Frames |
|---|---|---|
| `AN00` | `anm` | 32-bit |
| `AN10` | `anm` | bytes per pixel in each frame |
| `AN20` | `anm` | the same, with another play list |
| `AN21` | `anm` | the first frame is plain, the others are packed differences |
| `PL00` | `plt` | like `AN10`, without a play list |
| `PL10` | `plt` | like `AN21`, without a play list |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | opens the file as a list of frames |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the frames into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | turns the frames of `AN00` into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ArcANM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcANM.cs), [`ArcAN21.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcAN21.cs), [`ArcPL00.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcPL00.cs) and [`ArcPL10.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcPL10.cs)
- [arc_unpacker, `an21_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kaguya/an21_image_archive_decoder.cc) and the files next to it, one for each kind
- [Crass, `KaGuYa.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/KaGuYa/KaGuYa.cpp): dated January 2008, names the fields of the play list of `AN00`

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for Dungeon Crusaderz, Magical Witch Academy and other games by Atelier Kaguya. No game with this format is linked yet. The web archive has no program from the maker's site, at-kaguya.com.

## Related formats

- [KaGuYa AP picture](../k/kaguya-ap.md), [KaGuYa APS picture parts](../k/kaguya-aps.md): the still pictures of the same engine

## Technical specification

Numbers have the low byte first. In all kinds a rectangle is x, y, width and height, 4 bytes each. Pixels are grey (1 byte), blue, green, red (3 bytes) or blue, green, red, alpha (4 bytes). The bottom row comes first and rows aren't filled up.

**`AN00` and `AN10`:**

| Offset | Size | Meaning |
|---|---|---|
| 0x04 | 16 | rectangle of the whole |
| 0x14 | 2 | number of entries of the play list |
| 0x16 | 1 | 0 = show only the first frame, 1 = play all (Crass) |
| 0x17 | 1 | not used |
| 0x18 | 4 each | play list: time, in steps of about 25 ms, and number of the frame, 2 bytes each (Crass) |
| | 2 | number of frames |

Each frame is a rectangle, in `AN10` followed by the bytes per pixel (4 bytes), and then the pixels. The place of a frame is counted from the place of the whole.

**`AN20`:** the play list is a list of commands. Their number is at 0x04 (2 bytes) and they start at 0x08. Each is a byte: 0 has no data, 1 has 8 bytes, 2 to 5 have 4 bytes. After them comes a 16-bit number and as many entries of 8 bytes. The number of frames (2 bytes), the rectangle of the whole and the frames follow, each with its rectangle, its bytes per pixel and its pixels. What the commands do isn't known.

**`AN21`:** the same as `AN20` up to the entries of 8 bytes. Then:

1. The text `[PIC]10`, the number of frames (2 bytes) and the rectangle of the whole.
2. The first frame: rectangle, bytes per pixel (4 bytes), plain pixels.
3. Every other frame: a step (1 byte), the packed size (4 bytes) and the packed data. After unpacking, each byte is added to the same byte of the frame before.

The packed data are runs. With step *s*, bytes 0, *s*, 2*s* and so on of the frame come first, then 1, *s* + 1 and so on. When two bytes that follow each other are equal, a count comes next: that many more bytes of the same value. If the top bit of the count is set, its other seven bits are the high part, one more byte is the low part, and 128 is added. After a run, the next byte is always a plain one that starts anew.

**`PL00` and `PL10`:** the number of frames is at 0x04 (2 bytes) and the rectangle of the whole at 0x06. The frames start at 0x16. In `PL00` each has a rectangle, bytes per pixel and pixels. In `PL10` they are stored as in `AN21`.

## Open questions and notes

- For the size of a packed frame both readers take (x + width) × (y + height) × bytes per pixel, with x and y from the first frame. Neither says why the place counts.

## Sources

- [GARbro, `ArcANM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcANM.cs)
- [`ArcAN21.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcAN21.cs)
- [`ArcPL00.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcPL00.cs)
- [`ArcPL10.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kaguya/ArcPL10.cs)
- [arc_unpacker, `an21_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kaguya/an21_image_archive_decoder.cc)
- [Crass, `KaGuYa.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/KaGuYa/KaGuYa.cpp)
