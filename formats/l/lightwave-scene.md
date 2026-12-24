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
needs: []
---

# LightWave scene

The scenes of LightWave 3D as text. A scene names the [objects](../l/lightwave-object.md) that appear in it and says how they, the lights and the camera move from frame to frame.

## How to recognise it

Begins with a line `LWSC` and a line with the version of the format. A file that begins with `LWMO` holds only a motion, according to assimp's source.

## Versions and variants

| Version | Used by |
|---|---|
| 1 | LightWave before 6.0 |
| 2 | never released, says LightWave's documentation |
| 3 | LightWave 6.0 and later; movements are written in another way |
| 4 | not described; assimp's source expects a number for each item from this version on |

## What opens it

| Program | What it does |
|---|---|
| [assimp](https://github.com/assimp/assimp) (open source, C++) | reads versions 1 to 4 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Scene files](https://documentation.help/LightWave/lwsc.html), from LightWave's own documentation, dated 9 November 2001. It covers version 3 and calls itself an incomplete rough draft.
- [assimp: LWSLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/LWS/LWSLoader.cpp) shows how versions 1 to 4 differ
- [LightWave Scene File Format](http://www.martinreddy.net/gfx/3d/LWSC.txt), by NewTek, June 1995, for LightWave 4.0: a full guide to version 1, with every keyword and examples

## Samples

- [dexvert samples: lightWaveScene](https://sembiance.com/fileFormatSamples/text/lightWaveScene/)
- <http://www.except.nl/lightwave/scenes/> (from the wiki; not checked)
- [3DOBJ](http://cd.textfiles.com/blackphiles/PHILES/3DOBJ/): for example `TENNISBA.ZIP`

## Original software

None found yet.

## Related formats

- [LightWave object](../l/lightwave-object.md)

## Technical specification

Lines of text: a keyword and its values, with single spaces between them. From LightWave's documentation and assimp's source.

**Order in version 1:** scene, objects, lights, camera, effects, rendering, and the settings of the Layout window. Colours are three numbers from 0 to 255. Objects count from 1 when another item refers to them, as in `ParentObject 3`.

**The scene:** `FirstFrame`, `LastFrame`, `FrameStep` and `FramesPerSecond`.

**Items:** `LoadObjectLayer` (`LoadObject` in older versions) names an object file. `AddNullObject`, `AddLight` and `AddCamera` add other items. The lines that follow belong to that item. In version 3 items are numbered from 0 in the order of the file. Where the kind of item isn't clear, the number is written as 8 hexadecimal digits, and the first digit is 1 for an object, 2 for a light, 3 for a camera and 4 for a bone.

**Movements:** `ObjectMotion`, `LightMotion` and `CameraMotion`. There are nine channels: position x, y, z; heading, pitch and bank; scale x, y, z. In version 1 the next lines hold the number of channels (9) and the number of keys. Each key then has two lines:

```
x y z heading pitch bank
xscale yscale zscale frame linear tension continuity bias
```

Positions are in metres and angles in degrees. `linear` is 1 for a straight path and 0 for a curve; the last three go from −1 to 1. `EndBehavior` closes the list. Every item has at least a key at frame 0.

Other values that change over time have `(envelope)` in place of the number, and a list of keys of the same sort with one channel.

In version 3 each channel has a block of its own:

```
{ Envelope
  nkeys
  Key value time spantype p1 p2 p3 p4 p5 p6
  Behaviors pre post
}
```

`spantype` says how to go from the key before to this one: 0 TCB curve, 1 Hermite, 2 old Bezier, 3 straight line, 4 jump, 5 Bezier in two dimensions. `pre` and `post` say what happens before the first key and after the last: 0 value 0, 1 the nearest key, 2 repeat, 3 back and forth, 4 repeat with offset, 5 straight on.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/LightWave_3D> (the program came out in 1990)
- <https://fileformats.archiveteam.org/wiki/LightWave_Scene>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `LightWave 3D Scene` (224 files)
- <https://documentation.help/LightWave/lwsc.html>
- <http://www.martinreddy.net/gfx/3d/LWSC.txt>
- <https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/LWS/LWSLoader.cpp>
