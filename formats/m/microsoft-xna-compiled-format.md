---
id: microsoft-xna-compiled-format
name: "Microsoft XNA Compiled Format"
also_known_as: ["XNB"]
kinds: ["texture"]
extensions: ["xnb"]
mime_types: []
platforms: []
developers: ["Microsoft"]
first_released: "2006"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "Microsoft XNA Compiled Format"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xnbTexture2D"]
opened_by: "open tool"
status: researched
needs: ["versions", "specification"]
---

# Microsoft XNA Compiled Format

Game data prepared by Microsoft XNA, a set of tools for making games for Windows and Xbox. An `.xnb` file can hold a picture ("texture"), a sound, a 3D model, a font or anything else that a game needs.

## How to recognise it

Begins with `XNB` and one more letter: `w`, `m` or `x`, for the kind of device. The extension is `.xnb`.

## Versions and variants

The published description is for XNA Game Studio 4.0 (2011). Older versions were not looked up.

## What opens it

| Program | What it does |
|---|---|
| [XnaConvert](https://github.com/Athari/XnaConvert) | turns pictures into PNG; free program under the BSD licence |
| vibe2png, in dexvert | decodes pictures without their header (`.texture2d`); its own files say that it was written with AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Compiled (XNB) Content Format](https://web.archive.org/web/20180731134229/http://xbox.create.msdn.com/en-US/sample/xnb_format) (archived copy), by Microsoft, July 2011, with an example reader in C++

## Samples

- [dexvert samples: xnbTexture2D](https://sembiance.com/fileFormatSamples/image/xnbTexture2D/)

## Original software

None recorded yet.

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): also used for game textures

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Microsoft_XNA>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Microsoft_XNA_Compiled_Format), CC0
- [dexvert: `src/format/image/xnbTexture2D.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xnbTexture2D.js)
- <https://github.com/Athari/XnaConvert>
- [Compiled (XNB) Content Format](https://web.archive.org/web/20180731134229/http://xbox.create.msdn.com/en-US/sample/xnb_format)
