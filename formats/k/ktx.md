---
id: ktx
name: "KTX"
also_known_as: []
kinds: ["texture"]
extensions: ["ktx"]
mime_types: ["image/ktx"]
platforms: []
developers: ["Khronos Group"]
first_released: "2010"
date_basis: "sourced"
registry_ids:
  just_solve: "KTX"
  pronom: ["fmt/970"]
  wikidata: []
  loc: []
  dexvert: ["khronosTexture"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# KTX

KTX (Khronos Texture) is a file for textures, the pictures that graphics chips paint onto 3D shapes. It was made by the Khronos Group for OpenGL and OpenGL ES. This page is about version 1. Version 2 has a different layout and its [own page](../k/ktx2.md).

## How to recognise it

Version 1 files begin with `AB 4B 54 58 20 31 31 BB 0D 0A 1A 0A`: `KTX 11` between two marks. Version 2 has `32 30` (`20`) in place of `31 31`.

Names other tools give it: `Khronos Texture`, `image/ktx`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | 2010 | First version | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KTX) |
| 1, revised text | 3 September 2013 | Links to OpenGL 4.4 | [Specification](https://registry.khronos.org/KTX/specs/1.0/ktxspec.v1.html) |
| 1, revised text | 26 July 2018 | Byte order and palette textures explained | [Specification](https://registry.khronos.org/KTX/specs/1.0/ktxspec.v1.html) |
| 1, revised text | 22 December 2018 | Rules for text and padding | [Specification](https://registry.khronos.org/KTX/specs/1.0/ktxspec.v1.html) |
| 2 | see [KTX2](../k/ktx2.md) | New layout | [Specification](https://registry.khronos.org/KTX/specs/2.0/ktxspec.v2.html) |

PRONOM lists it as [fmt/970](https://pronom.nationalarchives.gov.uk/fmt/970).

## What opens it

| Program | What it does |
|---|---|
| [KTX-Software](https://github.com/KhronosGroup/KTX-Software) (Khronos) | the official library and tools: reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KTX File Format Specification](https://www.khronos.org/opengles/sdk/tools/KTX/file_format_spec/); archived: <https://web.archive.org/web/20200414231150/https://www.khronos.org/opengles/sdk/tools/KTX/file_format_spec/>
- [KTX™️ File Format Specification](http://github.khronos.org/KTX-Specification/) (version 2.0); archived: <https://web.archive.org/web/20191123013209/http://github.khronos.org/KTX-Specification/>
- [KTX version 1 specification](https://registry.khronos.org/KTX/specs/1.0/ktxspec.v1.html), current address

### More links

- [OpenGL ES SDK: KTX tool set](https://www.khronos.org/opengles/sdk/tools/KTX/)
  - [Khronos KTX Repository at GitHub](https://github.com/KhronosGroup/KTX)

## Samples

- <https://github.com/KhronosGroup/KTX/tree/master/testimages> (dead link, no archived copy found)
- [dexvert samples: khronosTexture](https://sembiance.com/fileFormatSamples/image/khronosTexture/)

## Original software

None recorded yet.

## Related formats

- [KTX2](../k/ktx2.md): the next version
- [DDS](../d/directdraw-surface.md): Microsoft's file for the same job

## Technical specification

After the 12-byte signature come thirteen 32-bit numbers. The first is `04030201` and shows the byte order. The others give the OpenGL type and format, width, height, depth, and the number of array elements, cube faces and sizes (mip levels), then the length of a block of named values.

After the named values, each size of the picture follows, largest first, with its byte length in front. The pixels are stored just as OpenGL takes them, compressed or not.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KTX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KTX), CC0
- <https://raw.githubusercontent.com/KhronosGroup/KTX-Software/main/README.md>
- [dexvert: `src/format/image/khronosTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/khronosTexture.js)
- [KTX version 1 specification](https://registry.khronos.org/KTX/specs/1.0/ktxspec.v1.html)
