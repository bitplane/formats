---
id: active-soft-edt
name: "Active Soft EDT"
also_known_as: ["EDT", ".TRUE"]
kinds: ["raster"]
extensions: ["edt"]
mime_types: []
platforms: ["Windows"]
developers: ["Active Soft"]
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

# Active Soft EDT

Pictures in 24-bit colour from visual novels by Active Soft. Colours that can't be copied from pixels nearby lie in a second block after the packed bits.

## How to recognise it

The first 10 bytes are `.TRUE`, then `8D 5D 8C CB` (two Japanese characters in Shift-JIS) and a zero.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageEDT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ActiveSoft/ImageEDT.cs)
- [arc_unpacker, `edt_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/active_soft/edt_image_decoder.cc): also reads the extra block of pictures that build on another one
- [Crass, `A98SYS ENGINE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/A98SYS%20ENGINE/A98SYS%20ENGINE.cpp): the same layout and packing; the extra block is 78 bytes long and the picture named in it has no ending

## Samples

None recorded yet.

## Original software

None linked. In December 2026 archive.org had games of this maker; they were left out here, and whether they hold files of this kind was not checked. The address of the maker's site was not found.

## Related formats

- [Active Soft ED8](active-soft-ed8.md): the format for 256 colours

## Technical specification

Little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 10 | signature |
| 14 | 2 | width |
| 16 | 2 | height |
| 22 | 4 | size of an extra block, 0 if there is none |
| 26 | 4 | size of the packed bits |
| 30 | 4 | size of the plain colours, a multiple of 3 |
| 34 | | the extra block, the packed bits, the plain colours |

**Extra block:** `.EDT_DIFF` and a zero, a colour of 3 bytes (blue, green, red), one more byte, and the name of another picture. The file then holds only what differs from that picture, and pixels of the given colour are clear. Only arc_unpacker reads this block; GARbro takes no notice of the field at 22.

Pixels are blue, green, red, with the top row first and no padding. The first pixel is the first plain colour. From then on, bits are read from the lowest bit of each byte. A number made of several bits has its highest bit first:

- `0`: take the next plain colour
- `1 0`: 5 bits choose a pixel nearby, then a length follows; copy that many pixels from there
- `1 1`: take the pixel before (next bit 0), or one of four pixels chosen by two more bits (next bit 1), and change it a little

**Pixels nearby:** numbers 0 to 27 are the four rows above, the fourth above first, each from three to the left to three to the right. 28 to 31 are the pixels 4, 3, 2 and 1 places before. The four for the short choice are, for 0 to 3: directly above, one to the left above, one to the right above, and directly above in the second row up (numbers 24, 23, 25 and 17).

**Length:** count the `1` bits up to the first `0`. With none, the length is 1. Otherwise read as many bits as there were ones, and put a 1 in front.

**Small change:** each of the three colours is first brought into the range 2 to 253. Then a bit: 0 leaves it. After 1, one bit gives the amount (1 or 2) and one the direction (0 down, 1 up).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageEDT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ActiveSoft/ImageEDT.cs)
- [arc_unpacker, `edt_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/active_soft/edt_image_decoder.cc)
- [Crass, `A98SYS ENGINE.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/A98SYS%20ENGINE/A98SYS%20ENGINE.cpp)
