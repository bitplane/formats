---
id: pvr-texture
name: "PVR Texture (Sega Dreamcast)"
also_known_as: []
kinds: ["texture"]
extensions: ["pvr"]
mime_types: []
platforms: ["Sega Dreamcast"]
developers: ["Sega"]
first_released: "1998"
date_basis: "sourced limit: the year the console came out"
registry_ids:
  just_solve: "PVR Texture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pvrTexture"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# PVR Texture (Sega Dreamcast)

PVR Texture is a graphics format associated with Sega and the Sega Dreamcast.

## How to recognise it

Begins `PVRT`, or `GBIX` with `PVRT` at offset 16.

## Versions and variants

| Beginning | What it is |
|---|---|
| `PVRT` | texture alone |
| `GBIX`, then `PVRT` | with an index number in front |

Imagination Technologies has its own `.pvr` format with a different layout. Some of those files begin `PVR` and the byte 3 (TrID).

## What opens it

| Program | What it does |
|---|---|
| Puyo Tools | decodes the picture: C#, MIT licence; PVR is on its list of textures |
| gameextractor | reads three 16-bit kinds; no writing |
| GIMP | named by dexvert as a converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [pvr2png](https://fabiensanglard.net/Mykaruga/)

## Documentation

- [PVR Graphic Formats](https://fabiensanglard.net/Mykaruga/tools/segaPVRFormat.txt), version 0.1, March 2006, a fan's description

## Samples

- [dexvert samples: pvrTexture](https://sembiance.com/fileFormatSamples/image/pvrTexture/)

## Original software

None recorded yet.

## Related formats

- [Sega GVR](../s/sega-gvr.md): the GameCube relative
- [PowerVR texture](../p/powervr-texture.md): another format with the same extension, by the maker of the chip

## Technical specification

After `PVRT` come the length, the pixel kind, the storage kind, and the width and height. Pixels can be 16-bit colour, with or without transparency, or numbers into a palette. They can be stored in rows, in a zigzag order called "twiddled", or as repeated small blocks ("VQ"). Smaller copies of the picture can be included.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Dreamcast>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PVR_Texture), CC0
- <https://github.com/nickworonekin/puyotools>
- [Game Extractor: `Viewer_PVM_PVMH_PVR_PVRT.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_PVM_PVMH_PVR_PVRT.java)
- [dexvert: `src/format/image/pvrTexture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pvrTexture.js)
- <https://fabiensanglard.net/Mykaruga/tools/segaPVRFormat.txt>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Dreamcast PVR texture; PowerVR PVR texture)
