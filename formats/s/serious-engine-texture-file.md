---
id: serious-engine-texture-file
name: "Serious Engine texture file"
also_known_as: []
kinds: ["texture"]
extensions: ["tex", "tbn"]
mime_types: []
platforms: ["Windows"]
developers: ["Croteam"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "Serious Engine texture file"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["croteamTextureFile"]
opened_by: "open tool"
status: researched
needs: []
---

# Serious Engine texture file

Serious Engine texture file is a graphics format associated with Serious Engine, a video game engine developed by Croteam for its Serious Sam series.

The format was also used by some third-party games that licensed the engine, such as:
- Alpha Black Zero: Intrepid Protocol, by Khaeon
- Carnivores: Cityscape, by Sunstorm Interactive
- Nitro Family, by Delphieye Entertainment

A version of Serious Engine was released as open source in 2016.

## How to recognise it

Files start with ASCII "`TVER`". At offset 4 is a version number that's either bytes `03 00 00 00`, or more commonly `04 00 00 00`.

ASCII "`TDAT`" usually appears at offset 8.

Names other tools give it: `Croteam texture file`, `Croteam texture Min`, `Croteam Serious Engine Texture`.

## Versions and variants

| Version number | Seen in |
|---|---|
| 3 | some files of a Serious Sam demo |
| 4 | most files |

From the wiki.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads version 4 and all its frames; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Serious Engine, at GitHub](https://github.com/Croteam-official/Serious-Engine/tree/b408e88a16fd01aa1cfd0e0a999c86c2c1437c9e) (e.g., [Texture.cpp](https://github.com/Croteam-official/Serious-Engine/blob/b408e88a16fd01aa1cfd0e0a999c86c2c1437c9e/Sources/Engine/Graphics/Texture.cpp))

## Documentation

### More links

- [Serious Sam Wiki: Serious Engine](https://serioussam.fandom.com/wiki/Serious_Engine)
- [Serious Sam’s Serious Engine source code released](https://www.croteam.com/serious-sam-source-code-released/)

## Samples

- [Nitro Family](https://archive.org/details/nitro-family_202307) → NitroFamily.rar → .../{*.tex, *.tbn}
- <https://discmaster.textfiles.com/browse/45627/CGCD130.iso/serioussam/serioussam.exe/Disk1/1_00c_demo.gro> → Textures, etc. (some v3 files in Thumbnails dir)
- [dexvert samples: croteamTextureFile](https://sembiance.com/fileFormatSamples/image/croteamTextureFile/)

## Original software

- [Serious Sam Test 1](https://archive.org/details/samtest_05292000) (Croteam, 29 May 2000, Windows)
- [Serious Sam: The First Encounter, special demo disc](https://archive.org/details/SeriousSamDemoSpecialEdition) (13 June 2001, Windows)
- [Serious Sam: The First Encounter 1.00](https://archive.org/details/serious-sam-the-first-encounter-jp-2001-win-1.00) (2001, Windows): the Japanese edition
- [Serious Engine, source](https://github.com/Croteam-official/Serious-Engine/tree/b408e88a16fd01aa1cfd0e0a999c86c2c1437c9e) (Croteam): the maker's repository

## Related formats

None known.

## Technical specification

Low byte first. After `TVER`, the version and `TDAT` come seven 32-bit numbers: flags, width, height, an unknown one, a shift and the number of frames, and then a four-letter mark. The stored width and height are divided by two as many times as the shift says. The pixels start at 40, frame after frame, as RGB or RGBA with 8 bits each. An animation part named `ANIM` can follow. The layout is from [wuimg: `src/lib/croteam.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/croteam.c#L70).

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Serious_Engine_texture_file>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Serious_Engine_texture_file), CC0
- [wuimg: `src/lib/croteam.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/croteam.c)
