---
id: playstation-gim
name: "PlayStation GIM (PSP / PS3)"
also_known_as: []
kinds: ["texture"]
extensions: ["gim"]
mime_types: []
platforms: ["PlayStation"]
developers: []
first_released: "2005"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["psxGIM"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# PlayStation GIM (PSP / PS3)

No description yet.

## How to recognise it

Names other tools give it: `PlayStation Graphics Image Map`, `image:Psp.GimFormat`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Puyo Tools | decodes the picture: C#, MIT licence; GIM is on its list of textures |
| GARbro | decodes the picture: in the shiikwi fork only; reads indexed, 16- and 32-bit pictures |
| gim2png (run by dexvert, wine) | another old program |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/PlayStation_Portable>

## Samples

- [dexvert samples: psxGIM](https://sembiance.com/fileFormatSamples/image/psxGIM/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/PlayStation_Portable>
- <https://github.com/nickworonekin/puyotools>
- `sources/p3/garbro/repo/out/Psp_ArcGim.cs` (survey file; public link needed) (github.com/shiikwi/GARbro)
- [dexvert: `src/format/image/psxGIM.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/psxGIM.js)
