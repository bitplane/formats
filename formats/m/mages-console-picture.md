---
id: mages-console-picture
name: "MAGES. plain console picture"
also_known_as: ["MAGES PS3/PSV Image Format"]
kinds: ["raster", "texture"]
extensions: []
mime_types: []
platforms: ["PlayStation 3", "PlayStation Vita"]
developers: ["MAGES."]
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

# MAGES. plain console picture

A very simple picture format in visual novels by MAGES. for consoles: eight bytes of header and plain pixels.

## How to recognise it

There is no signature. The first four bytes are width and height, the next four are 8, 32, 0x10008 or 0x20008. The length of the file must fit.

## Versions and variants

| Number at 4 | Contents |
|---|---|
| 32 | colours with alpha, 32 bits |
| 8 | 8-bit pixels with colours |
| 8 + 0x10000 or 8 + 0x20000 | alpha values only, 8 bits |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the kinds 32 and 8; writes 32 |
| [impacto](https://github.com/CommitteeOfZero/impacto/blob/85d84781e3ad0abed0989b6153ee54df888051b2/src/texture/plainloader.cpp) | a new engine for the games; reads all kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBIN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MAGES/ImageBIN.cs)
- [impacto, `plainloader.cpp`](https://github.com/CommitteeOfZero/impacto/blob/85d84781e3ad0abed0989b6153ee54df888051b2/src/texture/plainloader.cpp): says that several console releases use the format

## Samples

None recorded yet.

## Original software

- [Steins;Gate: Senkei Kousoku no Phenogram](https://archive.org/details/redump_disc_66791) (PlayStation 3), Japanese disc
- [Steins;Gate 0](https://archive.org/details/redump_disc_98628) (PlayStation 3), Japanese disc
- [Steins;Gate: Linear Bounded Phenogram](https://archive.org/details/steins-gate-linear-bounded-phenogram.-ps-vita) (PlayStation Vita)

The sources name no game, so it isn't known whether these have such pictures. None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | width |
| 0x02 | 2 | height |
| 0x04 | 4 | kind; GARbro reads only the low two bytes |
| 0x08 | | colours, if there are any, then the pixels |

- **32:** alpha, red, green, blue for each pixel.
- **8:** the colours, four bytes each (blue, green, red, alpha), then one byte per pixel.
- **8 with 0x10000 or 0x20000:** one alpha byte per pixel. impacto knows no difference between the two.

The top row comes first and rows aren't filled up.

## Open questions and notes

- **Number of colours:** the two readers disagree. impacto reads 256 colours (1,024 bytes). GARbro wants a file with 256 bytes between header and pixels and reads 64 colours. Neither says why.
- **Other byte order:** a note in impacto says that files for the Xbox 360 and PlayStation 3 may have the high byte first; it doesn't read those.

## Sources

- Date: no source
- [GARbro, `ImageBIN.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MAGES/ImageBIN.cs)
- [impacto, `plainloader.cpp`](https://github.com/CommitteeOfZero/impacto/blob/85d84781e3ad0abed0989b6153ee54df888051b2/src/texture/plainloader.cpp)
