---
id: shiinario-s25
name: "ShiinaRio S25 picture"
also_known_as: ["S25", "Shiina Rio S25"]
kinds: ["raster"]
extensions: ["s25"]
mime_types: []
platforms: ["Windows"]
developers: ["STUDIO Yoshikun"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# ShiinaRio S25 picture

A set of pictures with alpha from the Japanese visual novel engine ShiinaRio (椎名里緒). Rows can be shared between the pictures of one file.

## How to recognise it

The file starts with `S25` and a zero byte.

## Versions and variants

| Bit 31 of a frame's flags | Rows |
|---|---|
| 0 | plain values |
| 1 | differences to the pixel before |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all frames |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the frames into PNG |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the frames into BMP |
| [OpenShiina](https://github.com/kagaminehaku/OpenShiina) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageS25.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ShiinaRio/ImageS25.cs)
- [arc_unpacker, `s25_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/shiina_rio/s25_image_archive_decoder.cc): both kinds of row
- [OpenShiina, `S25Format.cs`](https://github.com/kagaminehaku/OpenShiina/blob/b22c4f34634f555a68633c76bee3c679b3382a02/src/OpenShiina.Core/Formats/S25Format.cs): its notes say that the code comes from GARbro
- [Crass, `RioShiina.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/RioShiina/RioShiina.cpp)

## Samples

None recorded yet.

## Original software

- [Sorcery Jokers All Ages Version](https://store.steampowered.com/app/703730), Windows, 2018, by 3rdEye and MangaGamer: sold at Steam. [GARbro's list of games](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/docs/supported.html) has Sorcery Jokers with version 2.50 of the engine

The same list names many more games with the engine, among them Draculius (2.38) and Helter Skelter (2.40). Which of them hold S25 files is not said. The titles tried at archive.org weren't there.

## Related formats

- [ShiinaRio MI4 picture](../s/shiinario-mi4.md): 24-bit pictures of the same engine
- [Forest CHD mask](../f/forest-chd.md): the masks of an earlier engine

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `S25`, 0 |
| 0x04 | 4 | number of frames |
| 0x08 | 4 each | place of each frame in the file; 0 = empty |

A frame:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | width |
| 0x04 | 4 | height |
| 0x08 | 4 | x position, signed |
| 0x0C | 4 | y position, signed |
| 0x10 | 4 | flags; bit 31 = rows hold differences |
| 0x14 | 4 each | place of each row, counted from the start of the file; the top row first |

A row starts with its length in 2 bytes, not counting them. If the row starts at an odd place in the file, one byte of padding follows, and the length counts it. The rest is a list of runs. Each run starts at an even place within the row, with a 2-byte number:

| Bits | Meaning |
|---|---|
| 13 to 15 | kind |
| 11 and 12 | number of bytes to skip after the number |
| 0 to 10 | number of pixels; 0 = the number follows in 4 bytes, after the skipped bytes |

| Kind | Data | Meaning |
|---|---|---|
| 2 | blue, green, red for each pixel | solid pixels |
| 3 | blue, green, red once | one solid colour for the whole run |
| 4 | alpha, blue, green, red for each pixel | pixels with alpha |
| 5 | alpha, blue, green, red once | one colour with alpha for the whole run |
| others | none | clear pixels |

In a frame with bit 31 set, the runs of kinds 2 and 4 hold differences: add the pixel before to each pixel of the run, from the second one on. This isn't done once but as many times as the row is used in the whole file, by all frames together. Both GARbro and arc_unpacker do it so.

## Open questions and notes

- The Crass plug-in is dated 15 February 2009. It gives the copyright as "Y.Yamada/STUDIO よしくん"; "Yoshikun" is only a way to write that name in Latin letters.

## Sources

- [GARbro, `ImageS25.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/ShiinaRio/ImageS25.cs)
- [arc_unpacker, `s25_image_archive_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/shiina_rio/s25_image_archive_decoder.cc)
- [OpenShiina, `S25Format.cs`](https://github.com/kagaminehaku/OpenShiina/blob/b22c4f34634f555a68633c76bee3c679b3382a02/src/OpenShiina.Core/Formats/S25Format.cs)
- [Crass, `RioShiina.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/RioShiina/RioShiina.cpp)
