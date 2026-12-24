---
id: rugp-crip007
name: "rUGP CRip007 and Cr6Ti picture"
also_known_as: ["RIP", "CRip007", "Cr6Ti", "R6Ti"]
kinds: ["raster"]
extensions: ["rip"]
mime_types: []
platforms: ["Windows"]
developers: ["relic", "âge"]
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

# rUGP CRip007 and Cr6Ti picture

The newer packed pictures of rUGP (relic Unified Game Platform), the visual novel system used by the Japanese maker âge. Two classes of objects share one packing: `CRip007` and `Cr6Ti`. The author of afhook says that `Cr6Ti` holds backgrounds and other pictures, and the `Rip` classes hold figures.

## How to recognise it

Picture files begin with A4 CB F6 29, like all single objects of this system. The class name `CRip007` or `Cr6Ti` follows a few bytes later. Inside a `.rio` archive the objects usually have no signature.

## Versions and variants

| Class | Header | Bits read from |
|---|---|---|
| `CRip007` | see below | the highest or the lowest bit, by a flag |
| `Cr6Ti` | see below | the lowest bit |

Still newer versions have the classes `CRip008` and `CRmt`. AgeReVerse reads some of their files.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows `CRip007` |
| [VisualNoveltools](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py) | turns `CRip007` into PNG |
| [galgame-script-tool](https://github.com/cssxsh/galgame-script-tool) | takes out `CRip007` pictures and puts them back |
| [rugptools](https://github.com/osmium76/rugptools) | shows `Cr6Ti` |
| [AgeReVerse](https://github.com/RepressedAlliance/AgeReVerse) | reads and writes `CRip007`, `Cr6Ti` and newer classes; its repository has files with instructions for AI helpers, and most commits are marked as written with one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ImageRIP.cs): `CRip007`
- [VisualNoveltools, `rip_image.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py): `CRip007` with all flags
- [rugptools, `RugpObject.cs`](https://github.com/osmium76/rugptools/blob/3ff587416e41eeeee7122fb122c90f7a36c409dd/RugpViewer/RugpLib/RugpObject.cs): `Cr6Ti`
- [chinesize, `r6ti.cpp`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Rugp/alterdec/src2/r6ti.cpp): `Cr6Ti`
- [afhook, `CR6Ti.cs`](https://github.com/eplightning/afhook/blob/3f613a097c07d3d9fb9969a130ea6d859b544f8a/editor/AFEditor/CR6Ti.cs): a writer for `Cr6Ti`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [rUGP CRip picture](../r/rugp-crip.md): the older packing
- [rUGP CS5i picture](../r/rugp-cs5i.md): pictures without packing

## Technical specification

The start of a file is described at [rUGP CRip picture](../r/rugp-crip.md). All numbers have the low byte first.

**`CRip007`:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | version |
| 0x04 | 4 | width, height of the canvas, 2 bytes each |
| 0x08 | 8 | x, y, width, height of the packed part, 2 bytes each |
| 0x10 | 4 | flags; lowest byte 2 = solid, 3 = with transparency |
| 0x14 | 1 | number of the step table |
| 0x15 | 2 | not known |
| 0x17 | 4 | way of packing: a byte of flags, then the number of bits for each colour (one byte each) |
| 0x1B | 2 | a link to another object, 0 = none; missing in old versions |
| | 4 | length of the packed data |
| | 4 | not known |

**`Cr6Ti`:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | not known |
| 0x04 | 8 | not known |
| 0x0C | 4 | width, height, 2 bytes each |
| 0x10 | 4 | flags; lowest byte 2 = solid, 3 = with transparency |
| 0x14 | 4 | way of packing, as above |
| 0x18 | 3 | not known |
| 0x1B | 2 | a link to another object, 0 = none |
| 0x1D | 4 | length of the packed data |
| 0x21 | 8 | not known |

**Numbers.** A number starts as 1. While the next bit is 1, another bit is added at its low end; a 0 bit ends it. So 0 = 1, 100 = 2, 110 = 3, 10100 = 4. A signed number is one bit 0 for zero, or 1, a sign bit (1 = minus) and such a number.

**Solid pictures.** The top row comes first. A row starts with black. It has groups in turns: a number n and n pixels with data, then a number m and m pixels that repeat the last colour. A pixel with data starts with a bit. 1 means the colour of the pixel above. After 0 come three signed numbers: for green, blue and red.

- The first is added to all three colours; the other two are added to blue and red on top. If green has more bits than the others, its change is shifted down for them.
- Each colour has its own number of bits, mostly 6 or 7. The result is shifted up to 8 bits. GARbro fills the low bits with ones, the other readers with zeroes.
- If flag 1 is set, the change that blue and red take over from green is held so that these colours don't leave their range. This happens before their own numbers are added.
- In pictures with transparency, "the pixel above" is the last colour stored in that column; clear pixels leave it as it was. In VisualNoveltools clear pixels set it to black if flag 8 is set. GARbro doesn't do that.
- If flag 2 isn't set, the blue and red numbers go through a step table first.
- If flag 4 is set, the change of green is added to the change of the pixel before, as far as this stays in range. After a pixel taken from above and after a repeat it starts again from 0.
- Flag 8 means that the bits are read from the lowest one of each byte.

`CRip007` has six step tables. The first leaves the numbers as they are. The others take small numbers to larger steps, for example 0, 1, 2, 4, 6, 9, 12, 15, 19 in the second. The full tables are in the source of GARbro and VisualNoveltools.

**With transparency.** Each row starts clear, with opacity 0. A signed number changes the opacity, which goes from 0 to 32:

- If the opacity is now 0, a number says how many clear pixels follow, and then the next change comes.
- If it is 32 (in pictures without flag 2: 31), a number says how many solid pixels follow before the next change.
- Any other value holds for one pixel.

The opacity in 8 bits is the value × 8, or 255 for solid pixels. The colours of all pixels that aren't clear are packed as above, in groups that go on over changes of the opacity.

## Open questions and notes

- **Link in `CRip007`:** GARbro reads 2 bytes at 0x1B. VisualNoveltools reads 3, a byte of 4 or 5 and a 2-byte 0, so the length stands one byte later there.
- **Size:** GARbro unpacks solid pictures at the size of the canvas and those with transparency at the size of the packed part. VisualNoveltools always takes the size of the part.
- The readers don't agree on the place of the bit counts for blue and red in the header. It makes no difference as long as both are the same.
- rugptools and chinesize take red before blue in `Cr6Ti`. afhook, which writes pictures for the original program, puts blue first, and so do the readers of `CRip007`.

## Sources

- Date: no source
- [GARbro, `ImageRIP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/rUGP/ImageRIP.cs)
- [VisualNoveltools, `rip_image.py`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/rugp/%E8%9E%BA%E6%97%8B%E5%9B%9E%E5%BB%8ARUGP5.8/rip_image.py)
- [rugptools, `RugpObject.cs`](https://github.com/osmium76/rugptools/blob/3ff587416e41eeeee7122fb122c90f7a36c409dd/RugpViewer/RugpLib/RugpObject.cs)
- [chinesize, `r6ti.cpp`](https://github.com/regomne/chinesize/blob/0c7be6eed8e1a0c5ab7b25024fc5e21125967c7f/Rugp/alterdec/src2/r6ti.cpp)
- [afhook, `CR6Ti.cs`](https://github.com/eplightning/afhook/blob/3f613a097c07d3d9fb9969a130ea6d859b544f8a/editor/AFEditor/CR6Ti.cs)
