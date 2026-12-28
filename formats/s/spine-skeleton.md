---
id: spine-skeleton
name: "Spine skeleton"
also_known_as: ["Spine JSON export", "Spine binary export"]
kinds: ["animation"]
extensions: ["json", "skel"]
mime_types: []
platforms: ["cross-platform"]
developers: ["Esoteric Software"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "MIME type", "specification"]
---

# Spine skeleton

An exported two-dimensional character of the animation program Spine. It holds bones, slots, skins, events and animations, but no pictures. The pictures come from separate files or from a [Spine texture atlas](../s/spine-atlas.md). There is a JSON form and a smaller binary form with the same content.

## How to recognise it

The JSON form has an object `skeleton` near the start, with `hash` and `spine`, the version of the program, such as `"spine": "3.8.24"`. The binary form has no signature. It starts with two strings, the hash and the version of Spine.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Spine Runtimes](https://github.com/EsotericSoftware/spine-runtimes/tree/a58210a5f2e4230ddf3a4286b3161d23ba773af0) | the official libraries, with their source, that load and show the files in many game engines |

## Documentation

- [Spine: JSON export format](http://esotericsoftware.com/spine-json-format): all parts of the JSON form
- [Spine: binary export format](http://esotericsoftware.com/spine-binary-format): all parts of the binary form

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Spine texture atlas](../s/spine-atlas.md): the pictures that belong to a skeleton

## Technical specification

From the two documents of the maker.

**JSON.** The root has the sections `skeleton`, `bones`, `slots`, `skins`, `events`, `animations` and those for the constraints. The section `skeleton` also gives the position and size of the figure as it was set up.

**Binary.** Numbers have the high byte first. A `varint` takes 1 to 5 bytes with 7 bits in each. A string is a `varint` with its length plus one, then UTF-8 text; 0 means no string. The file goes on in this order:

1. hash and version, both strings;
2. x, y, width and height, four floats;
3. one byte that says whether nonessential data is included; if so, the frame rate and the paths of the images and the sound follow;
4. a list of shared strings;
5. bones, slots, IK constraints, transform constraints and path constraints, each with a count in front;
6. the default skin, the other skins, the events and the animations.

## Open questions and notes

- Still to find out: the many attachment and timeline records of the binary form

## Sources

- Date: no source
- [Spine: JSON export format](http://esotericsoftware.com/spine-json-format)
- [Spine: binary export format](http://esotericsoftware.com/spine-binary-format)
