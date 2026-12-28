---
id: espresso3d-actor
name: "Espresso3D actor and map"
also_known_as: ["E3A", "E3M"]
kinds: ["3D model or scene", "animation"]
extensions: ["e3a", "e3m"]
mime_types: []
platforms: ["Java"]
developers: ["Curtis Moxley"]
first_released: "<=2004"
date_basis: "sourced limit: the reader in the source of Espresso3D, August 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Espresso3D actor and map

3D figures and maps for Espresso3D, an open game engine in Java.

## How to recognise it

Plain text, built of tags in capital letters with blocks between a start and an end sign. The endings `.e3a` (actor) and `.e3m` (map) come from the list of 3D Object Converter.

## Versions and variants

| Ending | Content |
|---|---|
| `.e3a` | an actor: a figure with bones and movements |
| `.e3m` | a map: rooms, terrain, lights and the way from one room to the next |

## What opens it

| Program | What it does |
|---|---|
| Espresso3D (Java, open source) | reads both |
| 3D Object Converter (Windows, closed) | reads or writes them, by its list |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Reader of the actor](https://raw.githubusercontent.com/Ethel-Software/espresso3d/6b525438f393322a9b23408de2a236fe66474610/Espresso3D/espresso3d/engine/fileloaders/E3DActorLoader.java)
- [Reader of the map](https://raw.githubusercontent.com/Ethel-Software/espresso3d/6b525438f393322a9b23408de2a236fe66474610/Espresso3D/espresso3d/engine/fileloaders/E3DMapLoader.java)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)

## Samples

None recorded yet.

## Original software

- [Espresso3D](https://github.com/Ethel-Software/espresso3d/tree/6b525438f393322a9b23408de2a236fe66474610), as source

## Related formats

None known.

## Technical specification

| Tags of an actor | Content |
|---|---|
| `TEXTURESET` | names a file with textures |
| `MODEL` | holds the `BONE` and `TRIANGLE` blocks and the movements |
| `BONE` | position, forward direction and up direction |
| `ANIMATION` | a name and the pictures per second. Holds `FRAME` blocks, which turn (`ROTATE`) or shift (`TRANSLATE`) a bone |

| Tags of a map | Content |
|---|---|
| `SECTOR` | a room with its triangles |
| `TERRAIN` | ground |
| `PORTAL` | an opening to another room, with `PORTALLINK` |
| `ACTOR`, `LIGHT`, `PARTICLESYSTEM` | things in the room |

If an animation gives no speed, 20 pictures per second are used.

## Open questions and notes

None recorded yet.

## Sources

- Date: [the reader of the actor](https://raw.githubusercontent.com/Ethel-Software/espresso3d/6b525438f393322a9b23408de2a236fe66474610/Espresso3D/espresso3d/engine/fileloaders/E3DActorLoader.java), whose first lines say that it was begun on August 2, 2004
- [Reader of the map](https://raw.githubusercontent.com/Ethel-Software/espresso3d/6b525438f393322a9b23408de2a236fe66474610/Espresso3D/espresso3d/engine/fileloaders/E3DMapLoader.java)
- [Formats of 3D Object Converter](http://3dconverter.synology.me/3doc/formats-f.html)
