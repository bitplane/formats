---
id: lightwave-scene
name: "LightWave scene"
also_known_as: ["LWS", "LWSC"]
kinds: ["3D model or scene", "animation"]
extensions: ["lws", "scn"]
mime_types: []
platforms: ["Amiga", "Windows", "Mac OS X"]
developers: ["NewTek"]
first_released: "1990"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "LightWave Scene"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lightWaveScene"]
opened_by: "library"
status: researched
needs: ["versions", "specification"]
---

# LightWave scene

The scenes of LightWave 3D as text. A scene names the [objects](../l/lightwave-object.md) that appear in it and says how they, the lights and the camera move from frame to frame.

## How to recognise it

Begins with the text `LWSC`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| [assimp](https://github.com/assimp/assimp) (open source, C++) | named by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The ArchiveTeam wiki's [page](https://fileformats.archiveteam.org/wiki/LightWave_Scene) links to two descriptions, which were not read.

## Samples

- [dexvert samples: lightWaveScene](https://sembiance.com/fileFormatSamples/text/lightWaveScene/)
- <http://www.except.nl/lightwave/scenes/> (from the wiki; not checked)
- [3DOBJ](http://cd.textfiles.com/blackphiles/PHILES/3DOBJ/): for example `TENNISBA.ZIP`

## Original software

None found yet.

## Related formats

- [LightWave object](../l/lightwave-object.md)

## Technical specification

Lines of text. The words `ObjectMotion`, `FirstFrame` and `FrameStep` are in all the files that TrID's definition was made from.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/LightWave_3D> (the program came out in 1990)
- <https://fileformats.archiveteam.org/wiki/LightWave_Scene>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `LightWave 3D Scene` (224 files)
