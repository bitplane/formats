---
id: spider-man-3-apk-texture
name: "Spider-Man 3 APK texture"
also_known_as: ["APKF", "Kung Fu Panda texture"]
kinds: ["texture"]
extensions: ["apk"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2007"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "specification"]
---

# Spider-Man 3 APK texture

Textures in the `.apk` archives of the games Spider-Man 3 and Kung Fu Panda. The description of a texture and its pixels are at different places of the archive. These files have nothing to do with the programs for Android with the same ending.

## How to recognise it

The archive starts with `APKF`. Its texture entries are of the kind `TEX`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_APK_APKF_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_APK_APKF_TEX.java) and [`Plugin_APK_APKF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_APK_APKF.java)

## Samples

None recorded yet.

## Original software

- [Kung Fu Panda](https://archive.org/details/Activision_Kung_Fu_Panda_DVD_Windows_2008_Eng) (Activision, 2008, Windows): the DVD

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first. A texture is described by 68 bytes. The pixels are in another part of the archive, in the same order as the entries.

| Offset | Meaning |
|---|---|
| 0 | 24 bytes, not known |
| 24 | width |
| 28 | height |
| 32 | 1, not known |
| 36 | number of sizes |
| 40 | kind of pixels |
| 44 | 24 bytes, 0 |

| Kind | Pixels |
|---|---|
| `DXT1`, `DXT3`, `DXT5` | DXT blocks |
| 21 | red, green, blue, opacity, says the reader |
| 50 | 8 bits, grey |

These are the numbers and letters of Direct3D 9. There, 21 means blue first.

## Open questions and notes

- This rests on one reader.
- The DVD of Kung Fu Panda has `.apk` archives in the folder `Setup/Data`, such as `Textures/Arial.apk`, `shanghai/art.apk` and `global/buttons.apk`.
- Which version of Spider-Man 3 has `.apk` archives isn't clear. Wikipedia names two makers: Treyarch for Windows, Xbox 360 and PlayStation 3, and Vicarious Visions for the PlayStation 2, PSP and Wii. No copy with such files was found.
- The Windows version of Kung Fu Panda is by Beenox Shift.

## Sources

- Date: <https://en.wikipedia.org/wiki/Spider-Man_3_%28video_game%29>
- [`Viewer_APK_APKF_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_APK_APKF_TEX.java)
- [`Plugin_APK_APKF`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_APK_APKF.java)
- <https://en.wikipedia.org/wiki/Kung_Fu_Panda_(video_game)> and <https://en.wikipedia.org/wiki/Spider-Man_3_(video_game)>: makers
