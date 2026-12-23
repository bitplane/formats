---
id: microsoft-xna-compiled-format
name: "Microsoft XNA Compiled Format"
also_known_as: []
kinds: ["texture"]
extensions: ["xnb"]
mime_types: []
platforms: []
developers: ["Microsoft"]
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "Microsoft XNA Compiled Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xnbTexture2D"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Microsoft XNA Compiled Format

XNB files are created by [Microsoft XNA](https://en.wikipedia.org/wiki/Microsoft_XNA) and distributed with many games. XNB is a general serialization format capable of representing arbitrary .NET objects, but there are common definitions for textures, sound samples, 3D models, fonts, and other game data. XNB files may use [LZX](https://fileformats.archiveteam.org/wiki/LZX) compression (referred to as the Xbox XMemCompress format).

## How to recognise it

Files begin with ASCII characters "`XNB`", followed by "`w`", "`m`", or "`x`".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2png (AI-written decoder in dexvert) | decodes the picture |
| XnaConvert (New BSD) | separate converter: Texture2D to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

Microsoft provides [XNB format documentation and sample code (archived)](https://web.archive.org/web/20180731134229/<http://xbox.create.msdn.com/en-US/sample/xnb_format)>.

- Specification: <https://web.archive.org/web/20180731134229/http://xbox.create.msdn.com/en-US/sample/xnb_format>

## Samples

- [dexvert samples: xnbTexture2D](https://sembiance.com/fileFormatSamples/image/xnbTexture2D/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_XNA>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Microsoft_XNA_Compiled_Format), CC0
- [dexvert: `src/format/image/xnbTexture2D.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xnbTexture2D.js)
- <https://github.com/Athari/XnaConvert>
