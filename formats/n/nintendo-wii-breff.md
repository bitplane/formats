---
id: nintendo-wii-breff
name: "Nintendo Wii particle effects (BREFF)"
also_known_as: []
kinds: ["animation"]
extensions: ["breff"]
mime_types: []
platforms: ["Wii"]
developers: ["Nintendo"]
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
needs: ["samples", "date", "versions"]
---

# Nintendo Wii particle effects (BREFF)

Particle effects for Wii games, such as smoke, sparks and stars. The file holds no pictures. It says how particles appear, move, turn and change colour, and calls their pictures by name. The pictures are in a [BREFT file](../n/nintendo-wii-breft.md).

## How to recognise it

Starts with the letters `REFF`, followed by `FE FF`. The letters `REFF` come again at offset 16.

## Versions and variants

The versions 7, 9, 10 and 11 are known. Version 7 is from the first Wii Sports, 9 from Mario Kart Wii, 10 from samples of Nintendo's development kit and 11 from New Super Mario Bros. Wii and later copies of Wii Sports.

## What opens it

| Program | What it does |
|---|---|
| [Actually-Working-BREFF-Converter](https://github.com/NSMBW-Community/Actually-Working-BREFF-Converter/blob/768e469396be284e24cbd440c4b5327f90b6d434/effect/effect.py) (Python) | turns versions 9 to 11 into JSON files and back |
| [particle-editor](https://github.com/castleballoon1/particle-editor/blob/0bbcb276112396510cdef33a75ca38e46ec964f9/ParticleEditor/Serial/BREFF.cs) (C#) | edits emitters and particles, without the animations |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [What the converter supports](https://github.com/NSMBW-Community/Actually-Working-BREFF-Converter/blob/768e469396be284e24cbd440c4b5327f90b6d434/README.md)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BREFT effect textures (Wii)](../n/nintendo-wii-breft.md)

## Technical specification

Numbers are stored high byte first. Names are stored as a 16-bit length and the text with a zero at its end; the length includes the zero.

### File

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | `REFF` |
| 4 | 2 | `FEFF` |
| 6 | 2 | version |
| 8 | 4 | size of the file |
| 12 | 2 | 16, size of this head |
| 14 | 2 | 1, count of blocks |
| 16 | 4 | `REFF` |
| 20 | 4 | size of the rest of the block |
| 24 | 4 | size of the project head, counted from here |
| 28 | 8 | 0 |
| 36 | 2 | length of the project name |
| 38 | 2 | 0 |
| 40 | | project name, filled up to a multiple of 4 |

Then comes the table of effects: its size (32 bits), the count of effects (16 bits) and two unused bytes. Each entry has the name of the effect, the offset of its data and their size, both 32 bits. The offsets count from the start of the table.

### Effect
An effect has three parts, one after the other.

**[Emitter](https://github.com/NSMBW-Community/Actually-Working-BREFF-Converter/blob/768e469396be284e24cbd440c4b5327f90b6d434/emitter/emitter.py).** It is the source of the particles. After four unused bytes comes the size of the rest, 332. Then follow flags, the shape, the time for which it works, the life of a particle, how many particles come and how often, speeds and directions, size, turn and place. The end of this part describes how the graphics chip mixes textures and colours. The shapes are disc (0), line (1), cube (5), cylinder (7), ball (8), point (9) and ring (10). A particle can be a point, a line, a free quad, a quad that faces the viewer, a quad along its direction, or a stripe.

**[Particle](https://github.com/NSMBW-Community/Actually-Working-BREFF-Converter/blob/768e469396be284e24cbd440c4b5327f90b6d434/particle/texture.py).**

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | size of what follows |
| 4 | 16 | four colours: red, green, blue, alpha |
| 20 | 8 | size, two floats |
| 28 | 8 | scale, two floats |
| 36 | 12 | turn, three floats |
| 48 | 24 | scale of the three textures, two floats each |
| 72 | 12 | turn of the three textures |
| 84 | 24 | shift of the three textures, two floats each |
| 108 | 12 | unused |
| 120 | 2 | how the textures repeat, four bits for each |
| 122 | 1 | how the textures are mirrored, two bits for each |
| 123 | 2 | two limits for alpha |
| 125 | 3 | chance in the turn, for each texture |
| 128 | 12 | turn offset of the three textures |
| 140 | | names of the three textures, filled up to a multiple of 4 |

The third texture shifts the others (an indirect texture). For repeat and mirror, the first texture has the lowest bits.

**[Animations](https://github.com/NSMBW-Community/Actually-Working-BREFF-Converter/blob/768e469396be284e24cbd440c4b5327f90b6d434/animations/anim.py).** There are two tables, for the particle and for the emitter. A table has the count of animations, the count of those that only run at the start, then for each animation 32 bits for a pointer (the converter writes 0), and for each its size. After both tables come the animations of the particle, then those of the emitter.

### Animation

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 1 | `AC`; `AB` when there is a value for each frame |
| 1 | 1 | which value is animated |
| 2 | 1 | kind: 0 colour or alpha bytes, 2 field at a later stage, 3 float of the particle, 4 texture, 5 new particles or emitters, 6 turn, 7 field, 11 float of the emitter |
| 3 | 1 | which of its components, one bit for each |
| 4 | 1 | flags, such as 32 for an endless loop |
| 5 | 1 | count of loops |
| 6 | 2 | start for the random numbers |
| 8 | 2 | count of frames |
| 10 | 2 | unused |
| 12 | 20 | sizes of five tables: keys, ranges, random values, names, info |

The tables follow. A key has the frame, says if the value is fixed or random, and how to go on to the next key: straight, as a curve or in a step.

## Open questions and notes

- The two programs agree on the head, the table and the particle.
- The emitter and the tables of the animations are only outlined here. The converter's source has all fields.
- Still to find: the layout of version 7

## Sources

- Date: no source
- [particle-editor, particle](https://github.com/castleballoon1/particle-editor/blob/0bbcb276112396510cdef33a75ca38e46ec964f9/ParticleEditor/Serial/Particle.cs)
- [BREFF converter, animation head](https://github.com/NSMBW-Community/Actually-Working-BREFF-Converter/blob/768e469396be284e24cbd440c4b5327f90b6d434/animations/header.py)
- [What the converter supports](https://github.com/NSMBW-Community/Actually-Working-BREFF-Converter/blob/768e469396be284e24cbd440c4b5327f90b6d434/README.md)
