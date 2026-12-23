---
id: ktx
name: "KTX"
also_known_as: []
kinds: ["texture"]
extensions: ["ktx"]
mime_types: ["image/ktx"]
platforms: []
developers: []
first_released: "2010"
date_basis: "sourced"
registry_ids:
  just_solve: "KTX"
  pronom: ["fmt/970"]
  wikidata: []
  loc: []
  dexvert: ["khronosTexture"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# KTX

KTX (Khronos Texture) is, according to its documentation, "a format for storing textures for OpenGL and OpenGL ES applications."

## How to recognise it

KTX files begin with a 12-byte signature: `AB 4B 54 58 20 ?? ?? BB 0D 0A 1A 0A`.

The "??" bytes are for a version number. Possible values include ASCII "`11`" and "`20`".

Names other tools give it: `Khronos Texture`, `image/ktx`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Khronos Texture File | not given | [fmt/970](https://pronom.nationalarchives.gov.uk/fmt/970) |

## What opens it

| Program | What it does |
|---|---|
| KTX-Software (Khronos) | decodes the picture |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KTX File Format Specification](https://www.khronos.org/opengles/sdk/tools/KTX/file_format_spec/); archived: <https://web.archive.org/web/20200414231150/https://www.khronos.org/opengles/sdk/tools/KTX/file_format_spec/>
- [KTX™️ File Format Specification](http://github.khronos.org/KTX-Specification/) (version 2.0); archived: <https://web.archive.org/web/20191123013209/http://github.khronos.org/KTX-Specification/>

### More links

- [OpenGL ES SDK: KTX tool set](https://www.khronos.org/opengles/sdk/tools/KTX/)
  - [Khronos KTX Repository at GitHub](https://github.com/KhronosGroup/KTX)

## Samples

- <https://github.com/KhronosGroup/KTX/tree/master/testimages>
- [dexvert samples: khronosTexture](https://sembiance.com/fileFormatSamples/image/khronosTexture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/KTX>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/KTX), CC0
- <https://raw.githubusercontent.com/KhronosGroup/KTX-Software/main/README.md>
- [dexvert: `src/format/image/khronosTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/khronosTexture.js)
