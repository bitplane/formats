---
id: alice-soft-dcf
name: "Alice Soft DCF"
also_known_as: ["DCF", "PCF"]
kinds: ["raster"]
extensions: ["dcf", "pcf"]
mime_types: []
platforms: ["Windows"]
developers: ["Alice Soft"]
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
needs: ["date", "samples", "documentation"]
---

# Alice Soft DCF

A picture stored as the difference to another one, from games by Alice Soft with its System 4 engine. A DCF file holds the name of a base picture, a map of the squares that stay the same, and a QNT picture with the rest. A PCF file lays a smaller picture over the base.

## How to recognise it

Starts with `dcf ` or `pcf `, with a space as the fourth letter.

## Versions and variants

| Kind | What differs |
|---|---|
| `dcf ` | same size as the base; squares marked in the map are taken from the base |
| `pcf ` | a part with a place of its own, laid over the base by its alpha |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds together with the base picture |
| [alice-tools](https://github.com/nunuhara/alice-tools) | reads DCF with the library libsys4 |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | takes the QNT out of DCF and leaves out the base |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [libsys4, `dcf.c`](https://github.com/nunuhara/libsys4/blob/5fdced55735778bb5d5856041930dbbc70daba2d/src/dcf.c): reads and writes DCF
- [GARbro, `ImageDCF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImageDCF.cs): DCF and PCF
- [arc_unpacker, `dcf_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/dcf_image_decoder.cc)

## Samples

None recorded yet.

## Original software

- [DALK Gaiden](https://archive.org/details/dalk-gaiden_202606), Alice Soft, 2002, for Windows, with the program `System40.exe`
- [Rance VI](https://archive.org/details/Rance_VI_Zeth_Houkai_Japan), the Japanese discs, for Windows
- Which kinds of picture these games hold was not checked

None of them was opened for this page.

## Related formats

- [Alice Soft QNT](alice-soft-qnt.md): the picture inside, and usually the base too

## Technical specification

A row of blocks. Each has a name of four letters and the size of what follows, 4 bytes, little-endian. All numbers are of that kind.

**`dcf ` or `pcf `**

| Offset in the block | Meaning |
|---|---|
| 0 | 1, the version |
| 4 | width |
| 8 | height |
| 12 | bits a pixel, 32 |
| 16 | length n of the name of the base picture |
| 20 | the name; each byte is turned left by (n mod 7) + 1 bits to read it |

**`dfdl`:** 4 bytes with the unpacked size, then a zlib stream. Unpacked, it is a number of squares (4 bytes) and one byte for each square of 16 x 16 pixels, row by row. A byte that isn't 0 means: take this square from the base. Pixels at the right and lower edge that don't fill a square always come from the new picture.

**`ptdl`:** x and y of the part; only GARbro reads it.

**`dcgd`, or `pcgd` in PCF:** a [QNT](alice-soft-qnt.md) picture.

The base is looked for as a QNT file with the same name, then as a PCF file.

## Open questions and notes

- GARbro reads the text of the name in the encoding of the archive; libsys4 as Shift-JIS.

## Sources

- Date: no source
- [libsys4, `dcf.c`](https://github.com/nunuhara/libsys4/blob/5fdced55735778bb5d5856041930dbbc70daba2d/src/dcf.c)
- [GARbro, `ImageDCF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/AliceSoft/ImageDCF.cs)
- [arc_unpacker, `dcf_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/alice_soft/dcf_image_decoder.cc)
