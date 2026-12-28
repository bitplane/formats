---
id: scoop-scp
name: "Scoop SCP picture"
also_known_as: ["SCPz"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: ["Scoop"]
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

# Scoop SCP picture

A packed [BMP](../b/bmp.md) file of the Japanese visual novel maker Scoop.

## How to recognise it

The file starts with `SCPz`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageSCP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Scoop/ImageSCP.cs)

## Samples

None recorded yet.

## Original software

- [Ojousama o Nerae](https://archive.org/details/ojousama-o-nerae) (Scoop, 1997, Windows): for adults. Changed copy: patched in February 2023 to run on later versions of Windows and without installation, by its description; no unchanged copy was found
- [Bounty Hunter Rudy](https://archive.org/details/bounty-hunter-rudy) (Scoop, 25 October 1996, NEC PC-98)

GARbro names no game with these files. Whether they have files of this kind isn't known.

## Related formats

- [BMP](../b/bmp.md): what is inside

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `SCPz` |
| 0x04 | 4 | length after unpacking, combined with a fixed number by exclusive or; the number is in the source above |
| 0x08 | | packed data |

**Packing.** Control bits are taken from words of four bytes, highest bit first. The lowest bit that is 1 in a word isn't a control bit; it marks the end of the word. When only zeroes are left after a bit has been taken, that bit is the mark, and the next word is read. The data starts with such a word. The bytes of the items come from the same stream.

- **Bit 0:** one byte of the file. The next byte is combined with the last byte made in this way by exclusive or. The first time it is combined with 0x7F.
- **Bit 1:** a copy. A number of two bytes is read, and the lower 16 bits of what is left of the control word (after the bit was shifted out) are added to it; anything above 16 bits is dropped. The upper four bits are the length and the lower twelve the distance. The length has 2 added, and the distance 1, so 0 is the byte just before.

If the four bits of the length are 0, a further byte is read. The value of the plain byte before the last one is added to it, keeping 8 bits (0x7F if there was only one plain byte so far, 0 if there was none). If the sum is 0, the data ends. If not, the length is this sum plus 15, plus the usual 2.

There is no window with a start value.

## Open questions and notes

- One search of public code found no other reader.

## Sources

- Date: no source
- [GARbro, `ImageSCP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Scoop/ImageSCP.cs)
