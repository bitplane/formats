---
id: pvr-texture
name: "PVR Texture"
also_known_as: []
kinds: ["texture"]
extensions: ["pvr"]
mime_types: []
platforms: []
developers: []
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "PVR Texture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pvrTexture"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# PVR Texture

PVR Texture is a graphics format associated with Sega and the Sega Dreamcast.

## How to recognise it

Names other tools give it: `Sega PVR image`, `Dreamcast PVR texture format`, `PowerVR Image texture format`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Puyo Tools | decodes the picture: C#, MIT licence; PVR is on its list of textures |
| gameextractor | decodes the picture: its source reads three 16-bit layouts of the Dreamcast kind |
| GIMP | separate converter |
| pvr2png (run by dexvert, win7) | another old program |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [pvr2png](https://fabiensanglard.net/Mykaruga/)

## Documentation

### More links

- [File format specification](https://fabiensanglard.net/Mykaruga/tools/segaPVRFormat.txt)

## Samples

- [dexvert samples: pvrTexture](https://sembiance.com/fileFormatSamples/image/pvrTexture/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dreamcast>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PVR_Texture), CC0
- <https://github.com/nickworonekin/puyotools>
- `sources/p3/ge/PVM_PVMH_PVR_PVRT.java` (survey file; public link needed) (github.com/wattostudios/GameExtractor)
- [dexvert: `src/format/image/pvrTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pvrTexture.js)
