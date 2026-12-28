---
id: bvh-biovision-hierarchy
name: "BVH (Biovision Hierarchy)"
also_known_as: ["Biovision hierarchical data"]
kinds: ["3D model or scene", "animation"]
extensions: ["bvh"]
mime_types: []
platforms: []
developers: ["Biovision"]
first_released: "<=1998"
date_basis: "sourced limit: the `.bvh` files on the disc of [Poser 3](https://archive.org/details/POSER3), 27 May 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# BVH (Biovision Hierarchy)

BVH holds recorded movements of people and animals. The company Biovision made it for its motion capture service. It replaced an older format of the same company, BVA. A file describes a skeleton and then gives the angles of all joints for each frame.

## How to recognise it

The file is text. The first word is `HIERARCHY`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Blender | open program |
| Assimp | open library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [University of Wisconsin: Biovision BVH](https://research.cs.wisc.edu/graphics/Courses/cs-838-1999/Jeff/BVH.html)
- [Assimp: reader, BVHLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/BVH/BVHLoader.cpp)
- [Wikipedia: Biovision Hierarchy](https://en.wikipedia.org/wiki/Biovision_Hierarchy)

## Samples

- [Poser 3](https://archive.org/details/POSER3): recordings of May 1998 in `Cool Stuff In Here!/Motion Capture/Biovision` of `POSER3.iso`, such as `dance01.bvh` and `golf_swing.bvh` (not opened)

## Original software

- [Poser 3](https://archive.org/details/POSER3), 1998, for Windows and Classic Mac OS, with recordings by Biovision on its disc
- [MotionBuilder 7](https://archive.org/details/motionbuilder7), a later program that works with recorded movements

Biovision's own programs were not found. In December 2026 archive.org was searched for the maker and the format. None of these was opened for this page.

## Related formats

- [Character Studio Biped motion (BIP)](../c/character-studio-biped-motion.md): movements in 3D Studio MAX
- [Acclaim skeleton and motion (ASF, AMC)](../a/acclaim-asf-amc.md): another text format for motion capture, in two files

## Technical specification

```
HIERARCHY
ROOT Hips
{
  OFFSET 0 0 0
  CHANNELS 6 Xposition Yposition Zposition Zrotation Xrotation Yrotation
  JOINT Chest
  {
    OFFSET 0 5 0
    CHANNELS 3 Zrotation Xrotation Yrotation
    End Site
    {
      OFFSET 0 5 0
    }
  }
}
MOTION
Frames: 2
Frame Time: 0.033333
0 0 0 0 0 0 0 0 0
0 0 1 0 5 0 0 0 0
```

- `OFFSET` is the place of a joint, measured from its parent. In an `End Site` it only gives the length of the last bone.
- `CHANNELS` gives the number of values for the joint, and what they are, in order.
- `Frame Time` is the length of a frame in seconds.
- Then comes a line for each frame, with the values of all joints in the order in which they appear above. Assimp takes the angles as degrees.
- The axes are right-handed, and y points up.

The order of the words in `CHANNELS` is also the order of the rotations. With `Zrotation Xrotation Yrotation`, a point is first turned around y, then around x, then around z. After that the offset is added, for the root also the recorded position, and the same is done for each parent.

## Open questions and notes

- The text from Wisconsin says that a file may hold more than one skeleton, each with its own `ROOT`. Assimp reads only one.
- It also warns that some programs expect tabs between the values.
- Length has no fixed unit.
- The entry for the format in Wikipedia calls a different company the later owner in two places, so we name none here.

## Sources

- Date: <https://research.cs.wisc.edu/graphics/Courses/cs-838-1999/Jeff/BVH.html>
- [University of Wisconsin: Biovision BVH](https://research.cs.wisc.edu/graphics/Courses/cs-838-1999/Jeff/BVH.html)
- [Assimp: reader, BVHLoader.cpp](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/BVH/BVHLoader.cpp)
- [Wikipedia: Biovision Hierarchy](https://en.wikipedia.org/wiki/Biovision_Hierarchy)
