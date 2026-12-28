---
id: music-girl-hatsune-miku-mdl
name: "Music Girl Hatsune Miku model (MDL)"
also_known_as: []
kinds: ["3D model or scene"]
extensions: ["mdl"]
mime_types: []
platforms: ["iOS"]
developers: ["Marza Animation Planet"]
first_released: "<=2012"
date_basis: "sourced limit: a news report on the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Music Girl Hatsune Miku model (MDL)

Models of a game for telephones with the singer Hatsune Miku that the plug-in calls "Music Girl for Miku"; its known name is Music Girl Hatsune Miku. Meshes, materials and textures are in one file.

## How to recognise it

The file begins with the four characters `mdl ` (with a space). The ending is used by many other games for other formats.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Noesis | shows and converts models with a plug-in, without bones |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Plug-in for Noesis: [`fmt_MusicGirlForMiku_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_MusicGirlForMiku_mdl.py)

## Samples

None recorded yet.

## Original software

- [Music Girl Hatsune Miku](https://archive.org/details/com-marza-musicgirl-miku-apk), Android, 2013
- [Music Girl Hatsune Miku 1.0](https://archive.org/details/com.marza.MusicGirl_Miku_en), Android, English
- [Music Girl Hatsune Miku 1.0](https://archive.org/details/music_girl_hatsune_miku_1_0_android_2_3_3), Android 2.3.3
- Changed copy: [Music Girl for Miku](https://archive.org/details/music-girl-for-miku-by-pass), iOS. The copy protection was removed, by its own page; no unchanged copy for iOS was found

## Related formats

None known.

## Technical specification

Low byte first. Numbers are 4 bytes unless something else is said; places count from the start of the file.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `mdl ` |
| 4 | 4, 4, 4 | not known |
|  | 4 | number of meshes |
|  | 4 | not known |
|  | 72 | not known |

Then, one after the other:

| Size | Meaning |
|---|---|
| 80 for each mesh | an unknown number, the number of corner points, 72 unknown bytes |
| 16 | number and place of the bones, two unknown numbers |
| 16 | number and place of the materials, two unknown numbers |
| 16 | number and place of the textures, two unknown numbers |
| 4 for each mesh | place of the corner points |
| 4 for each mesh | place of the indices |
| 4 for each mesh | not known |
| 16 for each texture | place, size, two unknown numbers |

A corner point has 32 bytes: position, normal, texture coordinates, all floating-point numbers. At the place of the indices stand two 2-byte numbers, the number of indices and the number of the material; the indices of 2 bytes follow and form one strip of triangles.

Material:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 32 | eight floating-point numbers |
| 32 | 4 | number of the texture |
| 36 | 24 | six floating-point numbers |
| 60 | 4 | not known |

Each texture is a complete [PVR](../p/pvr-texture.md) file with PVRTC compression.

## Open questions and notes

- The bones have a number and a place, but the plug-in does not read them.
- A web search and a search of the repositories on GitHub in December 2026 found no other description or reader.

## Sources

- Maker: [the game at archive.org](https://archive.org/details/com-marza-musicgirl-miku-apk)
- Date: <https://animenewsnetwork.com/interest/2012-09-19/raise-hatsune-miku-into-a-star-in-new-sega-ios/android-game>
- [`fmt_MusicGirlForMiku_mdl.py`](https://github.com/mrpostiga/noesis-plugins-official/blob/249d6ed953de3caf40376c8113e2bcd2b7a43a2d/finale00/fmt_MusicGirlForMiku_mdl.py)
