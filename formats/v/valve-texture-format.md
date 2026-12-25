---
id: valve-texture-format
name: "Valve Texture Format"
also_known_as: ["VTF"]
kinds: ["texture"]
extensions: ["vtf"]
mime_types: ["image/vnd.valve.source.texture"]
platforms: []
developers: ["Valve"]
first_released: "2004"
date_basis: "estimate, with a sourced limit of <=2004"
registry_ids:
  just_solve: "Valve Texture Format"
  pronom: ["fmt/985"]
  wikidata: []
  loc: []
  dexvert: ["vtf"]
opened_by: "open tool"
status: researched
needs: ["date"]
---

# Valve Texture Format

Textures for the Source engine by Valve, used in Half-Life 2 and later games.

## How to recognise it

Files start with `VTF` and a zero byte (`56 54 46 00`). The main version number, 7, follows as 4 bytes.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 7.2 and older | not found | Header without a list of resources | [GameExtractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VTF_VTF.java) |
| 7.3 and newer | not found | The header may be followed by a list of extra resources | as above |
| Any | not given | [fmt/985](https://pronom.nationalarchives.gov.uk/fmt/985) | PRONOM |

## What opens it

| Program | What it does |
|---|---|
| gameextractor | decodes the picture: its source reads indexed, plain, DXT and 16-bit float pixels |
| abydosconvert | decodes the picture: marked "Yes" on its own list |
| noesis (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### From the ArchiveTeam wiki

- [VTFLib](http://nemesis.thewavelength.net/index.php?p=40)
- [VTFEdit](http://nemesis.thewavelength.net/index.php?p=41)

## Documentation

- [Valve Developer Community: Valve Texture Format](https://developer.valvesoftware.com/wiki/Valve_Texture_Format) (not checked; the site refuses automated readers)

### More links

- [Valve Developer Community: Valve Texture Format](https://developer.valvesoftware.com/wiki/Valve_Texture_Format)

## Samples

- [dexvert samples: vtf](https://sembiance.com/fileFormatSamples/image/vtf/)

## Original software

None recorded yet.

## Related formats

- [DDS](../d/directdraw-surface.md): Microsoft's texture format, with the same DXT packing
- [Source engine model (MDL)](../v/valve-source-model-mdl.md): the models that use these textures

## Technical specification

From GameExtractor's reader; numbers have the low byte first.


| Offset | Size | Field |
| ---: | ---: | --- |
| 4, 8 | 4 each | version, 7 and the second number |
| 12 | 4 | size of the header; the pictures start there |
| 16, 18 | 2 each | width, height |
| 20 | 4 | flags; `4000` (hexadecimal) for the six faces of a cube |
| 24 | 2 | number of frames |
| 26 | 26 | skipped by the reader |
| 52 | 4 | pixel format |
| 56 | 1 | number of mipmaps |
| 57 | 4 | pixel format of the preview |
| 61, 62 | 1 each | width and height of the preview |

- A small preview picture, packed as DXT1 (format 13), can come first.
- The picture itself is stored as mipmaps from the smallest to the largest. Each of them holds every frame, every face and every slice.
- The pixel formats include 32-, 24- and 16-bit colour, 8-bit grey, palettes, DXT1, DXT3, DXT5, and 16 bits per channel, whole or floating-point. The numbers are 0 RGBA, 2 RGB, 3 BGR, 4 5-6-5, 5 grey, 6 grey with transparency, 7 palette, 8 only transparency, 11 ARGB, 12 BGRA, 13 DXT1, 14 DXT3, 15 DXT5, 20 DXT1 with transparency, 24 floating-point and 25 whole numbers with 16 bits. Not all of these can be opened by this reader.

## Open questions and notes

- The date is a limit: Half-Life 2 came out on 16 November 2004.

## Sources

- Date: <https://en.wikipedia.org/wiki/Half-Life_2>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Valve_Texture_Format), CC0
- [abydos' format list](http://snisurset.net/code/abydos/)
- [dexvert: `src/format/image/vtf.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/vtf.js)
- [GameExtractor: `Viewer_VTF_VTF.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_VTF_VTF.java)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
