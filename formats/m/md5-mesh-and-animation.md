---
id: md5-mesh-and-animation
name: "MD5 mesh and animation"
also_known_as: ["Doom 3 model", "id Tech 4 model", "md5mesh", "md5anim"]
kinds: ["3D model or scene", "animation"]
extensions: ["md5mesh", "md5anim", "md5camera"]
mime_types: []
platforms: ["Windows", "Linux", "macOS"]
developers: ["id Software"]
first_released: "<=2004"
date_basis: "sourced limit: the year of Doom 3"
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

# MD5 mesh and animation

The models of Doom 3 are text files. A `.md5mesh` has a skeleton and the triangles that hang on it. A `.md5anim` has one movement of that skeleton. A `.md5camera` has the path of a camera.

## How to recognise it

The first line is `MD5Version 10`. The second line starts with `commandline` and holds text in quotes, which may be empty.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Assimp | open library; reads all three |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [David Henry: MD5Mesh and MD5Anim files formats, August 2005](http://tfc.duke.free.fr/coding/md5-specs-en.html)
- [Assimp: parser, MD5Parser.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD5/MD5Parser.cpp)

## Samples

None recorded yet.

## Original software

- [Doom 3, demo](https://archive.org/details/Doom3_201405) (id Software, 2004, Windows)
- [Doom 3](https://archive.org/details/doom-3-pc-dvd-disks) (Windows): the files of the three discs

None of them was opened for this page.

## Related formats

- [Quake III MD3](../q/quake-3-md3.md): the format of the game before
- [Binary render model (Doom 3 BFG Edition)](../d/doom-3-bfg-binary-model.md): the binary form in the BFG edition

## Technical specification

Words and numbers are separated by spaces. Text stands in quotes, and vectors in round brackets with spaces inside. `//` starts a comment.

**Mesh file.** After the two first lines come `numJoints` and `numMeshes`. Then:

```
joints {
  "name" parent ( x y z ) ( qx qy qz )
}
mesh {
  shader "name"
  numverts n
  vert i ( s t ) first count
  numtris n
  tri i a b c
  numweights n
  weight i joint bias ( x y z )
}
```

- `parent` is the number of a joint, counted from 0, or −1 for a root. Positions and rotations of joints are those in the finished pose, not relative to the parent.
- A rotation is a quaternion of length 1 without its fourth part: w = −√(1 − x² − y² − z²), or 0 if the value under the root is below 0. Both descriptions use the minus sign.
- A point has no position of its own. It uses `count` weights from number `first` on. Turn the position of each weight by its joint's rotation, add the joint's position, multiply by the bias, and add up the results. The biases of one point add up to 1.
- The texture coordinate (0, 0) is the upper left corner of the picture.

**Animation file.** After the first lines come `numFrames`, `numJoints`, `frameRate` (frames per second) and `numAnimatedComponents`. Then:

- `hierarchy`: for each joint its name, parent, flags, and the place of its first value in a frame.
- `bounds`: a box for each frame, as two vectors.
- `baseframe`: a position and a rotation for each joint.
- `frame n`: the values of that frame, `numAnimatedComponents` of them.

The pose of a frame starts from the `baseframe`. Each flag replaces one number with the next value of the joint: 1, 2 and 4 stand for x, y and z of the position, 8, 16 and 32 for x, y and z of the rotation. Here joints are relative to their parents. The position of a joint is turned by the parent's rotation and added to the parent's position, and the rotations are multiplied, the parent's first.

## Open questions and notes

- The layout of the camera file isn't described here. David Henry's text leaves it out.

## Sources

- Date: <https://en.wikipedia.org/wiki/Doom_3>
- [David Henry: MD5Mesh and MD5Anim files formats, August 2005](http://tfc.duke.free.fr/coding/md5-specs-en.html)
- [Assimp: parser, MD5Parser.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/MD5/MD5Parser.cpp)
