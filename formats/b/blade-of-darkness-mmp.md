---
id: blade-of-darkness-mmp
name: "Blade of Darkness MMP textures"
also_known_as: ["Severance: Blade of Darkness textures"]
kinds: ["texture"]
extensions: ["mmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Rebel Act Studios"]
first_released: "<=2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification"]
---

# Blade of Darkness MMP textures

A bundle of textures from the game Blade of Darkness, also sold as Severance. Each texture has a name and is stored plain, with a palette or in full colour.

## How to recognise it

There is no signature. After the count of textures (4 bytes) comes the first entry, which starts with 02 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows textures of the kinds 1 and 5 |
| [BladeTex](https://github.com/ubaidnizamani/BladeTex) | takes textures out and builds MMP files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_MMP_MMPTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MMP_MMPTEX.java) and [`Plugin_MMP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MMP.java)
- BladeTex: [`tex_core.py`](https://github.com/ubaidnizamani/BladeTex/blob/654f3f62a065d6a250abbe618fd2acb4447bf478/tex_core.py)

## Samples

- [Severance: Blade of Darkness](https://archive.org/details/severance-blade-of-darkness_202302): `3DChars/Actors.mmp` of 11 January 2001 in the ZIP file, an installed copy of the game to which files of 2020 and 2022 were added (not opened)

## Original software

- [Blade of Darkness](https://archive.org/details/blade-of-darkness), January 2001, the disc published by Codemasters, for Windows

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file starts with the number of textures, 4 bytes. Each texture:

| Size | Meaning |
|---|---|
| 2 | 2 |
| 4 | checksum: CRC-32 of the pixels and the palette |
| 4 | length of all that follows the name |
| 4 | length of the name |
| | name |
| 4 | kind of pixels |
| 4 | width |
| 4 | height |
| | pixels |
| | for the kinds 1 and 3: the palette, 256 colours of red, green, blue |

| Kind | Pixels |
|---|---|
| 1 | number of a colour |
| 2 | one byte, opacity |
| 3 | number of a colour, with opacity |
| 4 | red, green, blue |
| 5 | red, green, blue, opacity |

The colours of the palette go from 0 to 63.

## Open questions and notes

- The readers disagree about the palette. BladeTex multiplies the colours by 4 when reading and divides them by 4 when writing. Game Extractor takes them as they are, which would make the pictures dark.
- For kind 3 no source says where the opacity is. BladeTex reads it like kind 1.
- The checksum comes from the part of BladeTex that writes files.

## Sources

- Date: <https://en.wikipedia.org/wiki/Severance:_Blade_of_Darkness>
- [`Viewer_MMP_MMPTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_MMP_MMPTEX.java)
- [`Plugin_MMP`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_MMP.java)
- [`tex_core.py`](https://github.com/ubaidnizamani/BladeTex/blob/654f3f62a065d6a250abbe618fd2acb4447bf478/tex_core.py)
