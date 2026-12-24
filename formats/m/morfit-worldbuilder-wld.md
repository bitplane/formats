---
id: morfit-worldbuilder-wld
name: "Morfit WorldBuilder world"
also_known_as: ["3D WorldBuilder design", "Morfit WLD"]
kinds: ["3D model or scene"]
extensions: ["wld"]
mime_types: []
platforms: ["Windows"]
developers: ["Morfit"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software", "release date"]
---

# Morfit WorldBuilder world

This is the world file of the Morfit 3D engine and its editor, WorldBuilder. It is a long text that describes rooms and things as groups of polygons, and also how the moving ones move.

## How to recognise it

Text that begins with `BEGIN DESIGN:` and ends with `END DESIGN:`.

## Versions and variants

None recorded.

## What opens it

No program that opens these files today was found.

## Documentation

- [Description on Paul Bourke's site](https://paulbourke.net/dataformats/wld/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

[WLD world (REND386, AVRIL)](../r/rend386-wld.md) is another world format with the same ending.

## Technical specification

The file is made of sections, each with a begin and an end line, and of lines with a name and a value.

- Modules ("groups"): named lists of polygons. One of them is called `main` and is the world itself.
- Polygons: name, direction, colour, picture, transparency, whether the picture is turned, how light falls off, and the points. A point has six numbers: x, y, z, the place in the picture (two numbers) and the light.
- Objects: a module put at a place with a scale.
- Tracks: lists of points for things that move; a track can be a loop.
- Moving objects: kind, control, track, and how the thing follows its goal, for example `chase_track`, `chase_flexible`, `chase_physics` or `no_chase`, with speed, force, softness, friction and more.
- Cameras: place, direction, angle of view from 1 to 179 degrees, how far one can see, and the distance of the eye.
- Animations, background and atmosphere.

The x axis points out of the screen, y to the right and z up. A place in a picture counts from its top left corner. The value -1 for it leaves the calculation to the engine.

## Open questions and notes

Only this one description was found.

## Sources

- [Description on Paul Bourke's site](https://paulbourke.net/dataformats/wld/)
